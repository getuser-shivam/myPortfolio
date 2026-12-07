import { storage } from '../storage';
import * as cheerio from 'cheerio';
import { ContentPost } from '../entities/ContentPost';

interface ScrapedArticle {
  title: string;
  link: string;
  description?: string;
  source: string;
  scrapedAt: Date;
}

interface TechNewsSource {
  name: string;
  url: string;
  selector: string;
  titleSelector: string;
  linkSelector: string;
  descSelector?: string;
}

// Free tech news sources for content scraping
const techNewsSources: TechNewsSource[] = [
  {
    name: 'Dev.to',
    url: 'https://dev.to/t/javascript',
    selector: '.crayons-story',
    titleSelector: '.crayons-story__title a',
    linkSelector: '.crayons-story__title a',
    descSelector: '.crayons-story__body',
  },
  {
    name: 'Hacker News',
    url: 'https://news.ycombinator.com/',
    selector: '.athing',
    titleSelector: '.storylink',
    linkSelector: '.storylink',
  },
  {
    name: 'GitHub Trending',
    url: 'https://github.com/trending',
    selector: '.Box-row',
    titleSelector: 'h1 a',
    linkSelector: 'h1 a',
    descSelector: 'p',
  },
];

interface AIProvider {
  name: string;
  generateContent: (prompt: string) => Promise<string>;
  isAvailable: () => Promise<boolean>;
}

// Free AI content generation alternatives
class FreeAIService {
  private providers: AIProvider[] = [];

  constructor() {
    // Initialize free AI providers
    this.providers = [
      {
        name: 'Hugging Face Inference',
        generateContent: this.generateWithHuggingFace.bind(this),
        isAvailable: this.checkHuggingFaceAvailability.bind(this),
      },
      {
        name: 'Local Template Generator',
        generateContent: this.generateWithTemplate.bind(this),
        isAvailable: async () => true, // Always available
      },
    ];
  }

  private async generateWithHuggingFace(prompt: string): Promise<string> {
    try {
      // Using Hugging Face's free inference API
      const response = await fetch('https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_length: 500,
            temperature: 0.7,
          },
        }),
      });

      if (!response.ok) {
        throw new Error('Hugging Face API unavailable');
      }

      const result = await response.json();
      return result[0]?.generated_text || this.generateWithTemplate(prompt);
    } catch (error) {
      console.warn('Hugging Face generation failed, falling back to template:', error);
      return this.generateWithTemplate(prompt);
    }
  }

  private async checkHuggingFaceAvailability(): Promise<boolean> {
    try {
      const response = await fetch('https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inputs: 'test' }),
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  private async generateWithTemplate(prompt: string): Promise<string> {
    // Template-based content generation as fallback
    const templates = [
      `In the rapidly evolving world of technology, {topic} has emerged as a game-changing innovation. This development represents a significant shift in how developers and businesses approach modern software solutions.\n\n**Key Highlights:**\n- Revolutionary approach to {topic}\n- Enhanced developer productivity and efficiency\n- Streamlined workflows and better user experiences\n- Growing adoption across major tech companies\n\n**Technical Implications:**\nThe implementation of {topic} brings several technical advantages including improved performance, better scalability, and enhanced security measures. Developers are increasingly incorporating these technologies into their tech stacks.\n\n**Future Outlook:**\nAs we move forward, {topic} is expected to become a cornerstone of modern development practices. Organizations investing in these technologies now will likely see significant competitive advantages.\n\n**Conclusion:**\nThe landscape of software development continues to evolve, and {topic} represents an exciting step forward in this journey. Stay tuned for more updates on this rapidly developing field.`,

      `**Breaking: {topic} Revolutionizes Modern Development**\n\nThe tech industry is buzzing with excitement over recent developments in {topic}. This innovative approach is reshaping how developers build and deploy applications.\n\n**What Makes This Special:**\n- Cutting-edge architecture and design patterns\n- Significant performance improvements\n- Better developer experience and tooling\n- Strong community support and adoption\n\n**Industry Impact:**\nMajor tech companies are already integrating {topic} into their production systems, reporting substantial improvements in efficiency and maintainability.\n\n**Getting Started:**\nFor developers looking to explore {topic}, there are numerous resources available including documentation, tutorials, and community-driven examples.\n\n**The Bottom Line:**\n{topic} represents a significant advancement in software development practices, offering solutions to long-standing challenges in the industry.`,
    ];

    const template = templates[Math.floor(Math.random() * templates.length)];
    const topic = this.extractTopicFromPrompt(prompt);
    
    return template.replace(/{topic}/g, topic);
  }

  private extractTopicFromPrompt(prompt: string): string {
    // Extract meaningful topic from prompt
    const keywords = prompt.toLowerCase().match(/\b(javascript|typescript|react|vue|angular|node|python|ai|machine learning|blockchain|cloud|devops|api|database|frontend|backend|fullstack|web development|mobile|ios|android|flutter|docker|kubernetes|microservices|serverless|cybersecurity|data science|analytics)\b/g);
    
    if (keywords && keywords.length > 0) {
      return keywords[0].charAt(0).toUpperCase() + keywords[0].slice(1);
    }
    
    return 'Modern Technology';
  }

  async generateContent(prompt: string): Promise<string> {
    for (const provider of this.providers) {
      try {
        const isAvailable = await provider.isAvailable();
        if (isAvailable) {
          const content = await provider.generateContent(prompt);
          if (content && content.length > 100) {
            return content;
          }
        }
      } catch (error) {
        console.warn(`Provider ${provider.name} failed:`, error);
        continue;
      }
    }

    // Final fallback
    return this.generateWithTemplate(prompt);
  }
}

class ContentService {
  private aiService = new FreeAIService();

  async scrapeTechNews(): Promise<ScrapedArticle[]> {
    const articles: ScrapedArticle[] = [];

    for (const source of techNewsSources) {
      try {
        const response = await fetch(source.url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; Portfolio Content Bot)',
          }
        });

        if (!response.ok) {
          console.warn(`Failed to fetch from ${source.name}:`, response.statusText);
          continue;
        }

        const html = await response.text();
        const $ = cheerio.load(html);

        $(source.selector).each((_, element) => {
          const title = $(element).find(source.titleSelector).text().trim();
          const link = $(element).find(source.linkSelector).attr('href') || '';
          const description = source.descSelector 
            ? $(element).find(source.descSelector).text().trim()
            : undefined;

          if (title && link) {
            articles.push({
              title,
              link: link.startsWith('http') ? link : `${new URL(source.url).origin}${link}`,
              description,
              source: source.name,
              scrapedAt: new Date()
            });
          }
        });
      } catch (error) {
        console.error(`Error scraping ${source.name}:`, error);
      }
    }

    return articles;
  }

  async generateTechContent(): Promise<Partial<ContentPost>> {
    try {
      // Get trending topics
      const articles = await this.scrapeTechNews();
      
      const topic = 'Modern Web Development';
      const query = articles.length > 0 ? articles[0].title : topic;

      const aiContent = await this.aiService.generateContent(query);
      const excerpt = aiContent.substring(0, 200) + '...';

      const title = this.generateTitle(topic);
      const tags = this.generateTags(topic, aiContent);
      const featuredImage = await this.generateImageUrl(topic);

      return {
        title,
        content: aiContent,
        excerpt,
        tags: JSON.stringify(tags), // Stringify the array for storage
        featuredImage,
        isPublished: true,
      };
    } catch (error) {
      console.error("Error generating tech content:", error);
      throw error;
    }
  }

  private generateTitle(_topic: string): string {
    // Placeholder for title generation logic
    return `Latest in ${_topic || "Tech"}`;
  }

  private generateTags(_topic: string, _content: string): string[] {
    // Placeholder for tag generation logic
    return [_topic.toLowerCase().replace(/ /g, ''), 'tech', 'ai'];
  }

  private async generateImageUrl(_topic: string): Promise<string> {
    // Placeholder for image URL generation logic
    // In a real app, this would integrate with an image generation service (e.g., DALL-E, Midjourney)
    return `https://source.unsplash.com/featured/?${_topic.toLowerCase().replace(/ /g, ',')}`;
  }

  async createAutomatedPost(): Promise<void> {
    try {
      const postData = await this.generateTechContent();
      await storage.createContentPost(postData);
      console.log('Automated content post created:', postData.title);
    } catch (error) {
      console.error('Error creating automated post:', error);
    }
  }

  async getLatestPosts(limit: number = 10): Promise<ContentPost[]> {
    return storage.getAllContentPosts(limit);
  }

  async incrementViewCount(postId: number): Promise<void> {
    await storage.incrementContentPostViewCount(postId);
  }
}

export const contentService = new ContentService();