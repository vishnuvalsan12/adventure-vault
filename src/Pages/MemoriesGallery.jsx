import React, { useState, useEffect } from 'react';
import { Container, Modal } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Trash2, Upload, Image as ImageIcon } from 'lucide-react';
import { commonAPI } from '../services/commonAPI'; 
import { serverURL } from '../services/serverURL';

function MemoriesGallery() {
    const { id } = useParams();
    const [memories, setMemories] = useState([]);
    const [preview, setPreview] = useState("");
    const [show, setShow] = useState(false);

    const fetchMemories = async () => {
        const res = await commonAPI("GET", `${serverURL}/memories`, "");
        if (res.status === 200) setMemories(res.data.filter(m => m.tripId === id));
    };

    const handleUpload = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result);
        if (file) reader.readAsDataURL(file);
    };

    const saveImage = async () => {
        if (!preview) return;
        const res = await commonAPI("POST", `${serverURL}/memories`, { url: preview, tripId: id });
        if (res.status === 201) { setShow(false); setPreview(""); fetchMemories(); }
    };

    useEffect(() => { fetchMemories(); }, [id]);

    return (
        <div style={galleryBg}>
            <Container>
                <div className="d-flex justify-content-between align-items-center mb-5">
                    <div>
                        <Link to="/trips" className="text-info text-decoration-none d-flex align-items-center gap-2 mb-2"><ArrowLeft size={18}/> Back</Link>
                        <h1 style={{ fontWeight: '900', fontSize: '3.5rem' }}>Visual <span style={{color: '#00b4d8'}}>Diary</span></h1>
                    </div>
                    <button onClick={() => setShow(true)} className="btn btn-info rounded-pill px-4 fw-bold shadow-lg"><Upload size={18} className="me-2"/> UPLOAD SYSTEM</button>
                </div>

                <div style={masonryContainer}>
                    {memories.map(m => (
                        <div key={m.id} className="memory-card" style={memoryItem}>
                            <img src={m.url} alt="trip" style={{ width: '100%', borderRadius: '15px' }} />
                            <div className="card-overlay" onClick={() => commonAPI("DELETE", `${serverURL}/memories/${m.id}`, {}).then(fetchMemories)}>
                                <Trash2 color="white" />
                            </div>
                        </div>
                    ))}
                </div>
            </Container>

            <Modal show={show} onHide={() => setShow(false)} centered>
                <div className="bg-dark p-4 rounded border border-info text-white text-center">
                    <h4 className="mb-4">Select from Computer</h4>
                    <label style={uploadArea}>
                        <input type="file" hidden onChange={handleUpload} />
                        {preview ? <img src={preview} style={{width:'100%', borderRadius:'10px'}} /> : <><ImageIcon size={40} className="mb-2 opacity-50"/><p className="small opacity-50">Click to browse</p></>}
                    </label>
                    <button className="btn btn-info w-100 mt-4 fw-bold" onClick={saveImage}>ADD TO GALLERY</button>
                </div>
            </Modal>

            <style>{`
                .memory-card { position: relative; break-inside: avoid; margin-bottom: 20px; transition: 0.3s; cursor: pointer; }
                .memory-card:hover { transform: scale(1.02); }
                .card-overlay { position: absolute; top:0; left:0; width:100%; height:100%; background: rgba(0,0,0,0.5); border-radius:15px; display:flex; align-items:center; justify-content:center; opacity:0; transition:0.3s; }
                .memory-card:hover .card-overlay { opacity: 1; }
            `}</style>
        </div>
    );
}

const galleryBg = {
    minHeight: '100vh', padding: '60px 0',
    backgroundImage: `linear-gradient(rgba(0, 8, 20, 0.9), rgba(0, 8, 20, 0.9)), url('http://googleusercontent.com/image_collection/image_retrieval/17885684031647825377_0')`,
    backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed', color: 'white'
};

const masonryContainer = { columnCount: 3, columnGap: '20px' };
const memoryItem = { breakInside: 'avoid' };
const uploadArea = { width: '100%', height: '200px', border: '2px dashed #00b4d8', borderRadius: '15px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' };

export default MemoriesGallery;