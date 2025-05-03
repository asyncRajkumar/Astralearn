import React, { useEffect } from 'react';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-python';
import './Markdown.css';

const MarkdownRenderer = ({ content }) => {
  useEffect(() => {
    Prism.highlightAll();
  }, [content]);

  const parseContent = (text) => {
    if (!text) return [];
  
    let html = text.replace(/```(\w*)([\s\S]*?)```/g, (_, lang, code) => {
      const language = lang || 'plaintext';
      return `<pre class="language-${language}"><code class="language-${language}">${code.trim()}</code></pre>`;
    });
  
    // Add <br> before numbered lists (1., 2., 3.)
    html = html.replace(/^(\d+\.\s+)/gm, '<br>$1');
  
    // Remove consecutive <br> tags EXCEPT those before numbers
    html = html.replace(/(<br>)+(?![^<]*?\d+\.)/g, '');
  
    html = html.replace(/^(\s*)[-*]\s(.+)$/gm, (_, indent, item) => {
      const level = Math.min(Math.floor(indent.length / 2), 3);
      return `${indent}<li style="margin-left: ${level * 15}px">${item}</li>`;
    });
  
    html = html.replace(/(<li.*?>.*?<\/li>)+/gms, '<ul style="margin: 8px 0; padding-left: 20px">$&</ul>');
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    html = html.replace(/\n{3,}/g, '\n\n');
    html = html.replace(/^\s+|\s+$/gm, '');
  
    return html;
  };

  return (
    <div 
      className="markdown-content"
      style={{
        fontFamily: 'Arial, sans-serif',
        lineHeight: 1.5,
        whiteSpace: 'pre-wrap',
        padding: '10px',
      }}
      dangerouslySetInnerHTML={{ __html: parseContent(content) }}
    />
  );
};

export default MarkdownRenderer;