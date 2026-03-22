import os
import sys
from pathlib import Path
from dotenv import load_dotenv

# Add the backend directory to sys.path
backend_dir = r"c:\Users\SURA VAISHNAVI\OneDrive\Desktop\FRNTD\hack_practice\crosslingual_rag\backend"
sys.path.append(backend_dir)

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "backend.settings")
import django
django.setup()

from api.views import get_vectorstore
from langchain_core.documents import Document

try:
    print("Testing get_vectorstore()...")
    vs = get_vectorstore()
    if vs:
        print("Vectorstore loaded/built successfully.")
        docs = vs.similarity_search("ration card", k=1)
        print(f"Similarity search works: {docs[0].page_content[:100]}...")
    else:
        print("Vectorstore is None.")
except Exception as e:
    import traceback
    traceback.print_exc()
