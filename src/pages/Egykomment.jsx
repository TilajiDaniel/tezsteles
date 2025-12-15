import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import '../App.css';

export const EgyItem = () => {
  const [adat, setAdat] = useState(null);
  const [itemsList, setItemsList] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [loading, setLoading] = useState(false);
  const { itemId } = useParams();

  const normalizeData = (response) => {
    if (!response) return null;
    let data = response;
    if (response.data) data = response.data;
    if (data.item) return data.item;
    return data;
  };

  const normalizeList = (response) => {
    if (!response) return [];
    let data = response;
    if (response.data) data = response.data;
    if (data.item) data = [data.item];
    return Array.isArray(data) ? data : [data];
  };

  // Lista betöltése
  const fetchItemsList = async () => {
    try {
      const res = await fetch('https://localhost:7242/api/Products');
      const tartalom = await res.json();
      setItemsList(normalizeList(tartalom));
    } catch (err) {
      console.error('Lista betöltés hiba:', err);
    }
  };

  // Item betöltése ID alapján
  const fetchItemById = async (id) => {
    setLoading(true);
    setAdat(null);
    try {
      const res = await fetch(`https://localhost:7242/api/Products/1${id}`);
      const tartalom = await res.json();
      setAdat(normalizeData(tartalom));
    } catch (err) {
      console.error('GET ID failed:', err);
      setAdat(null);
    } finally {
      setLoading(false);
    }
  };

  // URL paraméter alapján betöltés
  useEffect(() => {
    if (itemId) {
      fetchItemById(itemId);
      setSelectedId(itemId);
    }
  }, [itemId]);

  // Első betöltéskor lista
  useEffect(() => {
    fetchItemsList();
  }, []);

  const handleIdChange = (e) => {
    const newId = e.target.value;
    setSelectedId(newId);
    if (newId) {
      fetchItemById(newId);
    } else {
      setAdat(null);
    }
  };

  return (
    <div className="row m-5 p-5 border">
      <div className="col-md-6">
        {/* ID Választó */}
        <div className="card mb-4" style={{width: '400px'}}>
          <div className="card-body">
            <h4 className="card-title">Item ID kiválasztása</h4>
        

            {/* Közvetlen ID bevitel */}
            <div className="input-group">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Vagy írd be az ID-t"
                value={selectedId}
                onChange={handleIdChange}
              />
              <button 
                className="btn btn-outline-primary"
                onClick={() => selectedId && fetchItemById(selectedId)}
                disabled={!selectedId || loading}
              >
                {loading ? 'Betöltés...' : 'Betölt'}
              </button>
            </div>
            
            <Link to="/items" className="btn btn-secondary mt-2 d-block">← Vissza a listához</Link>
          </div>
        </div>
      </div>

      <div className="col-md-6">
        {/* Item részletek */}
        {loading && <div className="alert alert-info">Betöltés...</div>}
        {!adat && !loading && selectedId && (
          <div className="alert alert-warning">Nincs ilyen ID: {selectedId}</div>
        )}
        {adat && (
          <div className="card" style={{width: '400px'}}>
            <div className="card-body">
              <h4 className="card-title">
                <strong>{adat.name}</strong><br />
                ID: <code>{adat.id}</code><br />
                Price: <span className="text-success">${adat.price}</span>
              </h4>
              <pre className="mt-3 p-3 bg-light rounded small">
                {JSON.stringify(adat, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};