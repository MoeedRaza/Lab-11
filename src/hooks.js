import { useEffect, useState } from 'react';
import { addCartItem } from '../store.js';

export function useStoreData(load) {
  const [state, setState] = useState({ data: null, error: null, loading: true });

  useEffect(() => {
    let controller;
    async function refresh() {
      controller?.abort();
      controller = new AbortController();
      const { signal } = controller;
      setState({ data: null, error: null, loading: true });
      try {
        const data = await load(signal);
        if (!signal.aborted) setState({ data, error: null, loading: false });
      } catch (error) {
        if (!signal.aborted) setState({ data: null, error, loading: false });
      }
    }

    function refreshRestoredPage(event) {
      if (event.persisted) refresh();
    }

    refresh();
    window.addEventListener('pageshow', refreshRestoredPage);
    return () => {
      controller.abort();
      window.removeEventListener('pageshow', refreshRestoredPage);
    };
  }, [load]);

  function setData(data) {
    setState({ data, error: null, loading: false });
  }

  return { ...state, setData };
}

export function useAddToCart() {
  const [pendingId, setPendingId] = useState(null);
  const [notice, setNotice] = useState(null);

  async function add(product, quantity) {
    if (pendingId !== null) return;
    setPendingId(product.id);
    setNotice(null);
    try {
      await addCartItem(product.id, quantity);
      setNotice({ message: `${product.name} added to cart.` });
    } catch (error) {
      setNotice({ message: error.status ? error.message : 'Could not add this product. Check that the backend is running.', error: true });
    } finally {
      setPendingId(null);
    }
  }

  return { add, pendingId, notice };
}
