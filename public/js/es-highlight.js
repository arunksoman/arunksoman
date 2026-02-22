// Elasticsearch/Kibana Dev Tools Syntax Highlighting Enhancement
(function() {
  'use strict';
  
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
  
  // Simple JSON syntax highlighter
  function highlightJson(json) {
    // Replace patterns with colored spans
    json = json.replace(/"([^"]+)":/g, '<span class="json-key">"$1":</span>'); // Keys
    json = json.replace(/:\s*"([^"]*)"/g, ': <span class="json-string">"$1"</span>'); // String values
    json = json.replace(/:\s*(\d+)/g, ': <span class="json-number">$1</span>'); // Numbers
    json = json.replace(/:\s*(true|false)/g, ': <span class="json-boolean">$1</span>'); // Booleans
    json = json.replace(/:\s*(null)/g, ': <span class="json-null">$1</span>'); // Null
    return json;
  }
  
  function highlightElasticsearchQueries() {
    // Find all code blocks - cast a wider net
    const allCodeBlocks = document.querySelectorAll('pre code:not([data-es-highlighted])');
    
    allCodeBlocks.forEach(block => {
      const text = block.textContent || block.innerText;
      
      // Check if this looks like an Elasticsearch query
      if (!/^\s*(GET|POST|PUT|DELETE|PATCH|HEAD)\b/m.test(text)) {
        return;
      }
      
      const lines = text.split('\n');
      const processedLines = [];
      let foundHttpMethod = false;
      
      lines.forEach((line, index) => {
        // Check if this is an HTTP method line
        const httpMatch = line.match(/^(\s*)(GET|POST|PUT|DELETE|PATCH|HEAD)(\s+)(.+?)$/);
        
        if (httpMatch && !foundHttpMethod) {
          // First line with HTTP method
          foundHttpMethod = true;
          const [, leadingSpace, method, middleSpace, endpoint] = httpMatch;
          const methodClass = `http-method-${method.toLowerCase()}`;
          const escapedEndpoint = escapeHtml(endpoint);
          processedLines.push(`${leadingSpace}<span class="${methodClass}">${method}</span>${middleSpace}<span class="es-endpoint">${escapedEndpoint}</span>`);
        } else if (foundHttpMethod && (line.trim().startsWith('{') || line.trim().startsWith('"') || /^\s+/.test(line))) {
          // JSON content - apply JSON highlighting
          processedLines.push(highlightJson(escapeHtml(line)));
        } else {
          // Empty line or other content
          processedLines.push(escapeHtml(line));
        }
      });
      
      if (foundHttpMethod) {
        block.innerHTML = processedLines.join('\n');
        block.setAttribute('data-es-highlighted', 'true');
      }
    });
  }
  
  // Run on page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', highlightElasticsearchQueries);
  } else {
    highlightElasticsearchQueries();
  }
  
  // Run again after a short delay to catch any late-loaded content
  setTimeout(highlightElasticsearchQueries, 100);
})();
