"""
Main entry point for AI Agents
Orchestrates multi-agent workflow: Research -> Edit -> Write
"""

import json
import sys
import logging
from dotenv import load_dotenv
from .agents.researcher_agent import ResearcherAgent
from .agents.editor_agent import EditorAgent
from .agents.writer_agent import WriterAgent
from .utils.logger import setup_logger
from .utils.llm_config import get_llm_config

# Load environment variables
load_dotenv()

# Setup logging
logger = setup_logger(__name__)


class NewsletterOrchestrator:
    """Orchestrates the multi-agent newsletter generation workflow"""

    def __init__(self):
        self.llm_config = get_llm_config()
        self.researcher = ResearcherAgent(self.llm_config)
        self.editor = EditorAgent(self.llm_config)
        self.writer = WriterAgent(self.llm_config)

    def generate(self, topics):
        """
        Generate newsletter through multi-agent workflow
        
        Args:
            topics (list): List of research topics
            
        Returns:
            dict: Generated newsletter with title, content, markdown, and sources
        """
        try:
            logger.info(f"Starting newsletter generation for topics: {topics}")

            # Phase 1: Research
            logger.info("Phase 1: Researcher Agent - Gathering content...")
            research_results = self.researcher.research(topics)
            logger.info(f"Collected {len(research_results)} articles from research")

            # Phase 2: Edit
            logger.info("Phase 2: Editor Agent - Filtering and ranking content...")
            filtered_content = self.editor.edit(research_results)
            logger.info(f"Filtered to {len(filtered_content)} high-quality articles")

            # Phase 3: Write
            logger.info("Phase 3: Writer Agent - Composing newsletter...")
            newsletter = self.writer.write(filtered_content, topics)
            logger.info("Newsletter composition complete")

            return {
                "success": True,
                "title": newsletter.get("title"),
                "content": newsletter.get("content"),
                "markdown": newsletter.get("markdown"),
                "sources": research_results,
                "status": "completed",
            }

        except Exception as e:
            logger.error(f"Error in newsletter generation: {str(e)}", exc_info=True)
            return {
                "success": False,
                "error": str(e),
                "status": "failed",
            }


def main():
    """Main entry point"""
    try:
        # Parse input arguments
        if len(sys.argv) > 1:
            input_data = json.loads(sys.argv[1])
            topics = input_data.get("topics", [])
        else:
            topics = ["AI", "Machine Learning", "Web Development"]

        # Generate newsletter
        orchestrator = NewsletterOrchestrator()
        result = orchestrator.generate(topics)

        # Output result as JSON
        print(json.dumps(result))

    except json.JSONDecodeError as e:
        logger.error(f"Invalid JSON input: {str(e)}")
        print(json.dumps({"success": False, "error": "Invalid input format"}))
    except Exception as e:
        logger.error(f"Fatal error: {str(e)}", exc_info=True)
        print(json.dumps({"success": False, "error": str(e)}))


if __name__ == "__main__":
    main()
