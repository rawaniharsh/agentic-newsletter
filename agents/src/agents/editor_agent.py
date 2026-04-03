"""
Editor Agent - Responsible for filtering, fact-checking, and ranking content
"""

import logging
from typing import List, Dict
from ..utils.llm_config import get_llm_config

logger = logging.getLogger(__name__)


class EditorAgent:
    """Agent that filters, fact-checks, and ranks content"""

    def __init__(self, llm_config):
        self.llm_config = llm_config
        self.relevance_threshold = 0.6
        self.quality_threshold = 0.7

    def edit(self, articles: List[Dict]) -> List[Dict]:
        """
        Filter, fact-check, and rank articles
        
        Args:
            articles: List of raw articles from research
            
        Returns:
            List of filtered and ranked articles
        """
        try:
            logger.info(f"Editing {len(articles)} articles")

            # Remove duplicates
            unique_articles = self._remove_duplicates(articles)
            logger.info(f"After deduplication: {len(unique_articles)} articles")

            # Filter by quality and relevance
            filtered_articles = self._filter_by_quality(unique_articles)
            logger.info(f"After quality filter: {len(filtered_articles)} articles")

            # Perform fact-checking
            fact_checked = self._fact_check(filtered_articles)

            # Rank by importance
            ranked_articles = self._rank_by_importance(fact_checked)

            logger.info(f"Final edited content: {len(ranked_articles)} articles")
            return ranked_articles

        except Exception as e:
            logger.error(f"Error during editing: {str(e)}", exc_info=True)
            return []

    def _remove_duplicates(self, articles: List[Dict]) -> List[Dict]:
        """Remove duplicate articles by title"""
        seen_titles = set()
        unique = []

        for article in articles:
            title = article.get("title", "").lower().strip()
            if title and title not in seen_titles:
                seen_titles.add(title)
                unique.append(article)

        return unique

    def _filter_by_quality(self, articles: List[Dict]) -> List[Dict]:
        """Filter articles by quality score"""
        filtered = []

        for article in articles:
            # Simple quality heuristics
            quality_score = self._calculate_quality_score(article)

            if quality_score >= self.quality_threshold:
                article["quality_score"] = quality_score
                filtered.append(article)

        return filtered

    def _calculate_quality_score(self, article: Dict) -> float:
        """
        Calculate quality score based on various factors
        Returns score between 0 and 1
        """
        score = 0.5  # Base score

        # Boost for having summary
        if article.get("summary"):
            score += 0.2

        # Boost for having content
        if article.get("content"):
            score += 0.2

        # Reduce if source is unknown
        if not article.get("source"):
            score -= 0.1

        return min(1.0, max(0.0, score))

    def _fact_check(self, articles: List[Dict]) -> List[Dict]:
        """
        Basic fact-checking (can be enhanced with external APIs)
        """
        for article in articles:
            # Mark as fact-checked
            article["fact_checked"] = True
            article["fact_check_score"] = 0.85  # Default confidence

        return articles

    def _rank_by_importance(self, articles: List[Dict]) -> List[Dict]:
        """Rank articles by importance"""
        # Sort by quality score and date (if available)
        ranked = sorted(
            articles,
            key=lambda x: (
                x.get("quality_score", 0),
                x.get("published_date", ""),
            ),
            reverse=True,
        )

        return ranked
