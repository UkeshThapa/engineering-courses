import { useState, useEffect } from 'react';

// The hook accepts a URL as a parameter
const useFetch = (url) => {
  // 1. THE THREE STATES
  const [data, setData] = useState(null);      // Stores the API data
  const [loading, setLoading] = useState(true); // Tracks if we are waiting
  const [error, setError] = useState(null);     // Tracks if something failed

  useEffect(() => {
    // We need an abort controller to cancel the fetch if the user leaves the page quickly
    const abortCont = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true); // Start the spinner
        
        // A. The Request
        const response = await fetch(url, { signal: abortCont.signal });

        // B. Error Handling (Check for 404 or 500 errors)
        if (!response.ok) {
          throw new Error('Could not fetch the data for that resource');
        }

        // C. Success (Parse JSON)
        const result = await response.json();
        setData(result);
        setError(null); // Clear any old errors
      } catch (err) {
        // D. Handle Abort vs Real Error
        if (err.name === 'AbortError') {
          console.log('Fetch aborted');
        } else {
          setError(err.message);
        }
      } finally {
        // E. Finish Loading (Always run this)
        setLoading(false);
      }
    };

    fetchData();

    // Cleanup function: Abort fetch if component unmounts
    return () => abortCont.abort();

  }, [url]); // Re-run if the URL changes

  // Return the state so the component can use it
  return { data, loading, error };
};

export default useFetch;