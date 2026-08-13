import os
import pickle

import faiss
import numpy as np

from config import VECTOR_DIR


def _paths(user_id):
    """Each user gets their OWN index folder, so data is fully isolated."""
    folder = os.path.join(VECTOR_DIR, f"user_{user_id}")
    os.makedirs(folder, exist_ok=True)
    return os.path.join(folder, "index.faiss"), os.path.join(folder, "chunks.pkl")


def _load_existing(user_id):
    index_path, chunks_path = _paths(user_id)
    if os.path.exists(index_path) and os.path.exists(chunks_path):
        index = faiss.read_index(index_path)
        with open(chunks_path, "rb") as f:
            chunks = pickle.load(f)
        return index, chunks
    return None, []


def add_to_store(user_id, chunk_dicts, embeddings):
    """Append new chunks + embeddings to THIS user's FAISS index.

    Cosine similarity via normalized vectors + IndexFlatIP.
    """
    embeddings = np.array(embeddings).astype("float32")
    faiss.normalize_L2(embeddings)

    index, chunks = _load_existing(user_id)
    if index is None:
        index = faiss.IndexFlatIP(embeddings.shape[1])

    index.add(embeddings)
    chunks.extend(chunk_dicts)

    index_path, chunks_path = _paths(user_id)
    faiss.write_index(index, index_path)
    with open(chunks_path, "wb") as f:
        pickle.dump(chunks, f)

    return len(chunk_dicts)


def load_store(user_id):
    index, chunks = _load_existing(user_id)
    if index is None:
        raise ValueError("No documents indexed yet. Upload a PDF first.")
    return index, chunks
