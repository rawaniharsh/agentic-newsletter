"""
Writer Agent - Responsible for composing high-quality newsletter content
"""

import logging
from typing import List, Dict
from ..utils.llm_config import get_llm_config

logger = logging.getLogger(__name__)


class WriterAgent:
    """Agent that writes the newsletter content in Markdown"""

    def __init__(self, llm_config):
        self.llm_config = llm_config

    def write(self, articles: List[Dict], topics: List[str]) -> Dict:
        """
        Compose newsletter from articles
        
        Args:
            articles: Filtered and ranked articles
            topics: Original research topics
            
        Returns:
            Dict with title, content, and markdown
        """
        try:
            logger.info("Starting newsletter composition")

            # Generate title
            title = self._generate_title(topics)

            # Create sections
            markdown = self._compose_markdown(title, articles, topics)

            logger.info("Newsletter composition complete")

            return {
                "title": title,
                "content": markdown,  # Same as markdown for this implementation
                "markdown": markdown,
            }

        except Exception as e:
            logger.error(f"Error during writing: {str(e)}", exc_info=True)
            return {
                "title": "Newsletter",
                "content": "Error generating newsletter",
                "markdown": "# Newsletter\n\nError generating newsletter content.",
            }

    def _generate_title(self, topics: List[str]) -> str:
        """Generate newsletter title from topics"""
        from datetime import datetime

        date_str = datetime.now().strftime("%B %d, %Y")
        topics_str = " & ".join(topics[:3])  # Use first 3 topics
        return f"Weekly Newsletter: {topics_str} - {date_str}"

    def _compose_markdown(self, title: str, articles: List[Dict], topics: List[str]) -> str:
        """Compose full newsletter in Markdown format"""
        markdown = []

        # Title
        markdown.append(f"# {title}\n")

        # TL;DR Section
        markdown.append("## TL;DR\n")
        markdown.append(self._generate_tldr(articles))
        markdown.append("")

        # Key Updates Section
        markdown.append("## Key Updates\n")
        markdown.append(self._generate_key_updates(articles))
        markdown.append("")

        # Deep Dive Section
        markdown.append("## Deep Dive\n")
        markdown.append(self._generate_deep_dive(articles))
        markdown.append("")

        # Sources Section
        markdown.append("## Sources\n")
        markdown.append(self._generate_sources(articles))

        return "\n".join(markdown)

    def _generate_tldr(self, articles: List[Dict]) -> str:
        """Generate TL;DR section"""
        tldr_points = []

        for i, article in enumerate(articles[:5], 1):  # Top 5 articles
            title = article.get("title", "Article")
            source = article.get("source", "Unknown")
            tldr_points.append(f"{i}. **{title}** - {source}")

        return "\n".join(tldr_points)

    def _generate_key_updates(self, articles: List[Dict]) -> str:
        """Generate key updates section with summaries"""
        updates = []

        for article in articles[:10]:  # Top 10 articles
            title = article.get("title", "")
            summary = article.get("summary", article.get("content", "")[:200])
            source = article.get("source", "Unknown")

            update = f"""
### {title}
**Source:** {source}  
{summary}
"""
            updates.append(update)

        return "\n".join(updates)

    def _generate_deep_dive(self, articles: List[Dict]) -> str:
        """Generate deep dive section with detailed analysis"""
        deep_dive = "This week's newsletter covers the latest developments in:\n\n"

        for article in articles[:3]:  # Top 3 for deep dive
            title = article.get("title", "")
            content = article.get("content", "")[:500]
            link = article.get("link", "#")

            deep_dive += f"""
#### {title}
{content}

[Read full article]({link})

---
"""

        return deep_dive

    def _generate_sources(self, articles: List[Dict]) -> str:
        """Generate sources/references section"""
        sources = []

        for i, article in enumerate(articles, 1):
            title = article.get("title", "Article")
            link = article.get("link", "#")
            source = article.get("source", "Unknown")
            date = article.get("published_date", "")

            source_line = f"{i}. [{title}]({link}) - {source}"
            if date:
                source_line += f" ({date})"

            sources.append(source_line)

        return "\n".join(sources)
