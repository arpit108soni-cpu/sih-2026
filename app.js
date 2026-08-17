// Front-end demo app for BioBridge Bharat
// Simulates a backend by using bundled data and sessionStorage.
(function(){
  /**
   * Create a URL-safe query id from a user query.
   * Example: "TP53 + breast cancer" -> "tp53_breast_cancer"
   * @param {string} text
   * @returns {string}
   */
  function makeQueryId(text){
    return String(text || '').toLowerCase().trim().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
  }

  /**
   * Load the bundled examples map from `data/evidence.json`.
   * Returns an object keyed by qid.
   */
  async function loadBundledExamples(){
    try{
      const r = await fetch('data/evidence.json');
      if(!r.ok) throw new Error('Failed to load bundled examples');
      return await r.json();
    }catch(e){ console.warn('loadBundledExamples:', e.message); return {} }
  }

  /**
   * Synthesize or fetch a query result.
   * - If a bundled example exists, store it in sessionStorage and return its qid.
   * - Otherwise create a simulated synthesis object and store it.
   * @param {string} query
   * @returns {Promise<string>} qid
   */
  async function synthesizeOrFetchQuery(query){
    const qid = makeQueryId(query);
    const examples = await loadBundledExamples();
    if(examples && examples[qid]){
      sessionStorage.setItem(`synthesis:${qid}`, JSON.stringify(examples[qid]));
      sessionStorage.setItem('last-synthesis-qid', qid);
      return qid;
    }

    // Generate a readable, self-describing simulated result
    const now = new Date().toISOString();
    const queryUrl = encodeURIComponent(query);
    const generated = {
      qid,
      query,
      created: now,
      evidence_score: Math.floor(60 + Math.random()*35),
      reproducibility: Math.floor(50 + Math.random()*45),
      biological_support: Math.floor(50 + Math.random()*45),
      clinical_evidence: Math.floor(10 + Math.random()*60),
      publications: Math.floor(3 + Math.random()*40),
      datasets: Math.floor(0 + Math.random()*12),
      mechanisms: ["Mechanism A","Mechanism B"],
      strategies: ["Strategy 1","Strategy 2"],
      compounds: [{name:"Example Compound", mechanism:"Unknown", phase:1}],
      trials: [{
        id:"NCT00000000",
        title:"Clinical trial evidence for " + query,
        status:"Ongoing",
        phase:"2",
        url:"https://clinicaltrials.gov/search?cond=" + queryUrl
      }],
      candidates: [{gene:"Candidate Gene", score:80, supporting:12, contradictory:2}],
      evidence_items: [{
        type:"publication",
        title:"PubMed results for " + query,
        url:"https://pubmed.ncbi.nlm.nih.gov/?term=" + queryUrl
      }, {
        type:"dataset",
        title:"GEO dataset search for " + query,
        url:"https://www.ncbi.nlm.nih.gov/geo/?term=" + queryUrl
      }],
      provenance: {
        trials: ["https://clinicaltrials.gov/search?cond=" + queryUrl],
        publications: ["https://pubmed.ncbi.nlm.nih.gov/?term=" + queryUrl],
        datasets: ["https://www.ncbi.nlm.nih.gov/geo/?term=" + queryUrl]
      },
      gaps: ["This is a simulated result; add real data for accuracy."]
    };
    sessionStorage.setItem(`synthesis:${qid}`, JSON.stringify(generated));
    sessionStorage.setItem('last-synthesis-qid', qid);
    return qid;
  }

  /** Populate example buttons on the index page using bundled examples. */
  async function populateExampleButtons(){
    const examples = await loadBundledExamples();
    const container = document.getElementById('example-list');
    if(!container) return;
    container.innerHTML = '';
    // Create a button for each example; show a short label
    Object.values(examples).forEach(ex => {
      const btn = document.createElement('button');
      btn.className = 'px-3 py-1 border rounded';
      btn.textContent = ex.query;
      btn.title = 'Try example: ' + ex.query;
      btn.addEventListener('click', () => {
        const input = document.getElementById('query-input');
        if(input) input.value = ex.query;
        // Immediately synthesize when user clicks an example
        document.getElementById('synth-btn').click();
      });
      container.appendChild(btn);
    });
    // If no examples, show a helpful hint
    if(!Object.keys(examples).length){
      container.textContent = 'No bundled examples found.';
    }
  }

  // Attach event handlers on DOM ready
  document.addEventListener('DOMContentLoaded', function(){
    const synthBtn = document.getElementById('synth-btn');
    if(!synthBtn) return;
    synthBtn.addEventListener('click', async function(){
      const q = document.getElementById('query-input').value.trim();
      if(!q) return alert('Please enter a query (or click an example)');
      synthBtn.disabled = true; synthBtn.textContent = 'Synthesizing…';
      try{
        const qid = await synthesizeOrFetchQuery(q);
        // Navigate to the evidence view (reads from sessionStorage) and render both the map and dashboard in one results view.
        location.href = `evidencemap.html?qid=${qid}&view=all`;
      }catch(e){ alert('Synthesis failed: '+(e && e.message ? e.message : e)) }
      synthBtn.disabled = false; synthBtn.textContent = 'Synthesize';
    });

    // Fill the example buttons from bundled data for discoverability
    populateExampleButtons();
  });
})();
