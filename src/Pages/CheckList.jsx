import React, { useState, useEffect } from 'react';
import { Container, Form } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom'; 
import { Circle, Trash2, Plus, ArrowLeft } from 'lucide-react';
import { commonAPI } from '../services/commonAPI'; 
import { serverURL } from '../services/serverURL';

function CheckList() {
    const { id } = useParams(); 
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    const fetchTasks = async () => {
        try {
            const res = await commonAPI("GET", `${serverURL}/checklist`, "");
            if (res.status === 200) {
                // Filter to show only tasks for THIS trip ID
                setTasks(res.data.filter(item => item.tripId === id) || []);
            }
        } catch (err) { console.log(err); }
    };

    const addTask = async (e) => {
        e.preventDefault();
        if (!newTask) return;
        try {
            await commonAPI("POST", `${serverURL}/checklist`, { 
                task: newTask, 
                completed: false, 
                tripId: id // Linking task to trip
            });
            setNewTask("");
            fetchTasks();
        } catch (err) { console.log(err); }
    };

    const deleteTask = async (taskId) => {
        try {
            await commonAPI("DELETE", `${serverURL}/checklist/${taskId}`, {});
            fetchTasks();
        } catch (err) { console.log(err); }
    };

    useEffect(() => { fetchTasks(); }, [id]);

    return (
        <div style={{ minHeight: '100vh', paddingTop: '50px', background: '#000814', color: 'white' }}>
            <Container style={{ maxWidth: '600px' }}>
                <Link to="/trips" className="text-white mb-4 d-inline-block text-decoration-none">
                    <ArrowLeft size={18} /> Back to Vault
                </Link>
                <h2 className="text-center mb-5" style={{ color: '#d4a373', letterSpacing: '2px', fontWeight: '300' }}>TRIP ESSENTIALS</h2>
                
                <Form onSubmit={addTask} className="d-flex gap-2 mb-4">
                    <Form.Control 
                        type="text" 
                        placeholder="Add packing item..." 
                        value={newTask} 
                        onChange={(e) => setNewTask(e.target.value)}
                        style={{ background: 'transparent', color: 'white', border: 'none', borderBottom: '1px solid #d4a373', borderRadius: '0' }}
                    />
                    <button type="submit" className="btn" style={{ background: '#d4a373', color: 'white' }}><Plus /></button>
                </Form>

                <div className="p-4" style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)' }}>
                    {tasks.length > 0 ? tasks.map((item) => (
                        <div key={item.id} className="d-flex justify-content-between align-items-center mb-3 border-bottom border-secondary pb-2">
                            <span><Circle size={18} className="me-3" color="#d4a373" /> {item.task}</span>
                            <Trash2 size={18} className="text-danger" style={{ cursor: 'pointer', opacity: 0.7 }} onClick={() => deleteTask(item.id)} />
                        </div>
                    )) : <p className="text-center opacity-50">List is empty.</p>}
                </div>
            </Container>
        </div>
    );
}
export default CheckList;