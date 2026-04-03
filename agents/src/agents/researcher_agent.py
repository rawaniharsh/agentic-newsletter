"""
Researcher Agent - Responsible for gathering and scraping content
"""

import logging
from typing import List, Dict
from ..tools.scraper import WebScraper
from ..utils.llm_config import get_llm_config

logger = logging.getLogger(__name__)


class ResearcherAgent:
    """Agent that researches and gathers content from multiple sources"""

    def __init__(self, llm_config):
        self.llm_config = llm_config
        self.scraper = WebScraper()
        self.sources = ["google", "github", "hacker_news"]

    def research(self, topics: List[str]) -> List[Dict]:
        """
        Research topics across multiple sources
        
        Args:
            topics: List of research topics
            
        Returns:
            List of collected articles with metadata
        """
        try:
            all_articles = []

            for topic in topics:
                logger.info(f"Researching topic: {topic}")

                # Scrape from Google
                google_results = self.scraper.search_google(topic)
                all_articles.extend(google_results)

                # Scrape from GitHub
                github_results = self.scraper.search_github(topic)
                all_articles.extend(github_results)

                # Scrape from Hacker News
                hn_results = self.scraper.search_hacker_news(topic)
                all_articles.extend(hn_results)

            logger.info(f"Total articles collected: {len(all_articles)}")
            return all_articles

        except Exception as e:
            logger.error(f"Error during research: {str(e)}", exc_info=True)
            return []

    def extract_metadata(self, article: Dict) -> Dict:
        """
        Extract structured metadata from article
        
        Returns:
            Dict with title, summary, source, link, published_date
        """
        return {
            "title": article.get("title", ""),
            "summary": article.get("summary", ""),
            "source": article.get("source", ""),
            "link": article.get("link", ""),
            "published_date": article.get("published_date"),
            "content": article.get("content", ""),
        }
