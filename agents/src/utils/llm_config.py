"""
LLM Configuration - Sets up Ollama/Llama integration
"""

import logging
import os

logger = logging.getLogger(__name__)


def get_llm_config() -> dict:
    """
    Get LLM configuration for Ollama/Llama
    
    Returns:
        dict: Configuration dictionary with LLM settings
    """
    base_url = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
    model = os.getenv("OLLAMA_MODEL", "llama2")

    config = {
        "model": model,
        "base_url": base_url,
        "temperature": 0.7,
        "max_tokens": 2048,
        "top_p": 0.9,
        "timeout": 300,
    }

    logger.info(f"LLM Config: {model} at {base_url}")

    return config


def call_llm(prompt: str, config: dict) -> str:
    """
    Call Ollama LLM with given prompt
    
    Args:
        prompt: The prompt to send to LLM
        config: LLM configuration
        
    Returns:
        str: Response from LLM
    """
    try:
        import requests
        import json

        url = f"{config['base_url']}/api/generate"
        
        payload = {
            "model": config["model"],
            "prompt": prompt,
            "temperature": config.get("temperature", 0.7),
            "stream": False,
        }

        response = requests.post(
            url,
            json=payload,
            timeout=config.get("timeout", 300),
        )

        if response.status_code == 200:
            result = response.json()
            return result.get("response", "")
        else:
            logger.error(f"LLM API error: {response.status_code}")
            return ""

    except Exception as e:
        logger.error(f"Error calling LLM: {str(e)}", exc_info=True)
        return ""
