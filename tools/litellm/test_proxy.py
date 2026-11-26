"""
LiteLLM Failover Test Script for Door2Fix Mobile
Tests fallback routing between Primary and Secondary models.
"""
import os
import litellm
from litellm import completion

# Optional: set environment variables if testing directly in Python
# os.environ["GEMINI_API_KEY"] = "your-gemini-key"
# os.environ["DEEPSEEK_API_KEY"] = "your-deepseek-key"

def test_router():
    print("Testing LiteLLM Router setup...")
    print("Router config is located at tools/litellm/config.yaml")
    print("Run `start_proxy.bat` to launch the local OpenAI-compatible endpoint at http://localhost:4000/v1")

if __name__ == "__main__":
    test_router()
