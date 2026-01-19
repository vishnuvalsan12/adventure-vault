import React, { useEffect, useState } from 'react';
import { Modal, Container, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Camera, CheckSquare, ArrowLeft } from 'lucide-react';
import { addTripAPI, deleteTripAPI, getTripAPI } from '../services/allAPI';

function TripsList() {
    const [show, setShow] = useState(false);
    const [tripData, setTripData] = useState([]);
    const [allTrip, setAllTrip] = useState({ tripDescp: '' });

    const handleClose = () => { setShow(false); setAllTrip({ tripDescp: '' }); };
    const handleShow = () => setShow(true);

    const getTrip = async () => {
        const result = await getTripAPI();
        if (result.status === 200) setTripData(result.data);
    };

    const addTrip = async () => {
        if (!allTrip.tripDescp) return alert("Please name your adventure!");
        const randomId = Math.floor(Math.random() * 1000).toString();
        const newTrip = { 
            tripDescp: allTrip.tripDescp, 
            tripImage: `https://picsum.photos/seed/${randomId}/800/600`,
            id: randomId 
        };
        const result = await addTripAPI(newTrip);
        if (result.status === 201) { handleClose(); getTrip(); }
    };

    useEffect(() => { getTrip(); }, []);

    return (
        <div style={vaultWrapper}>
            <Container>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                    <div>
                        <Link to="/" className="text-info text-decoration-none d-flex align-items-center gap-2 mb-2"><ArrowLeft size={18}/> Home</Link>
                        <h1 style={{ fontWeight: '900', margin: 0, fontSize: '3rem' }}>Adventure Vault</h1>
                    </div>
                    <button className="btn btn-info fw-bold px-4" onClick={handleShow}>
                        <Plus size={20} /> NEW ADVENTURE
                    </button>
                </div>

                {/* HORIZONTAL GRID */}
                <div style={gridContainer}>
                    {tripData?.map((trip) => (
                        <div key={trip.id} style={tripCard}>
                            <img src={trip.tripImage} alt="trip" style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
                            <div style={{ padding: '20px' }}>
                                <h4 style={{ textTransform: 'capitalize', marginBottom: '15px' }}>{trip.tripDescp}</h4>
                                
                                {/* Button Group with Rs. */}
                                <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                                    <Link to={`/expenses/${trip.id}`} className="btn btn-sm btn-outline-info flex-grow-1 py-2">Budget</Link>
                                    <Link to={`/checklist/${trip.id}`} className="btn btn-sm btn-outline-warning flex-grow-1 py-2"><CheckSquare size={14}/> List</Link>
                                    <Link to={`/memories/${trip.id}`} className="btn btn-sm btn-outline-light flex-grow-1 py-2"><Camera size={14}/> Gallery</Link>
                                </div>

                                <div style={{ textAlign: 'right', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '10px' }}>
                                    <Trash2 className="text-danger" style={{ cursor: 'pointer' }} onClick={() => deleteTripAPI(trip.id).then(getTrip)} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>

            {/* Modal */}
            <Modal show={show} onHide={handleClose} centered>
                <div className="bg-dark p-4 rounded text-white border border-info shadow-lg">
                    <h3>Where to?</h3>
                    <input className="form-control bg-secondary text-white border-0 mt-3" placeholder="Destination Name" value={allTrip.tripDescp} onChange={(e) => setAllTrip({ ...allTrip, tripDescp: e.target.value })} />
                    <button className="btn btn-info w-100 mt-4 fw-bold" onClick={addTrip}>CREATE JOURNEY</button>
                </div>
            </Modal>
        </div>
    );
}

const vaultWrapper = {
    minHeight: '100vh', padding: '60px 0',
    backgroundImage: `linear-gradient(rgba(0, 8, 20, 0.8), rgba(0, 8, 20, 0.8)), url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1920&q=80')`,
    backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed', color: 'white'
};

const gridContainer = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px' };

const tripCard = { background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', borderRadius: '25px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden' };

export default TripsList;