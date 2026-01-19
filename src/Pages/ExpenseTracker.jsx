import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Table } from 'react-bootstrap';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { getExpenseAPI, addExpenseAPI, deleteExpenseAPI } from '../services/allAPI';

function ExpenseTracker() {
    const { id } = useParams();
    const [expenses, setExpenses] = useState([]);
    const [input, setInput] = useState({ title: '', amount: '' });

    const fetchExpenses = async () => {
        const res = await getExpenseAPI();
        if (res.status === 200) setExpenses(res.data.filter(e => e.tripId === id));
    };

    useEffect(() => { fetchExpenses(); }, [id]);

    // Calculate total in Indian Numbering System
    const total = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0);

    return (
        <div style={trackerBg}>
            <Container>
                <Link to="/trips" className="text-info text-decoration-none d-flex align-items-center gap-2 mb-4">
                    <ArrowLeft size={18} /> Back to Vault
                </Link>
                
                <div className="d-flex justify-content-between align-items-end mb-5">
                    <h1 style={{ fontWeight: '900', fontSize: '3.5rem', margin: 0 }}>Budget <span style={{color: '#00b4d8'}}>Log</span></h1>
                    <div className="text-end">
                        <span className="opacity-50 small">TOTAL SPENT</span>
                        <h2 className="text-success fw-bold m-0">Rs. {total.toLocaleString('en-IN')}</h2>
                    </div>
                </div>

                <Row className="gx-5">
                    {/* LEFT SIDE: INPUT FORM */}
                    <Col lg={4}>
                        <div style={glassBox} className="p-4 mb-4">
                            <h5 className="mb-4">New Entry</h5>
                            <div className="mb-3">
                                <label className="small opacity-75 mb-1">Description</label>
                                <input className="form-control bg-dark text-white border-secondary" placeholder="e.g. Hotel Stay" value={input.title} onChange={e => setInput({...input, title: e.target.value})} />
                            </div>
                            <div className="mb-4">
                                <label className="small opacity-75 mb-1">Amount (Rs.)</label>
                                <input type="number" className="form-control bg-dark text-white border-secondary" placeholder="0" value={input.amount} onChange={e => setInput({...input, amount: e.target.value})} />
                            </div>
                            <button className="btn btn-info w-100 fw-bold" onClick={() => addExpenseAPI({...input, tripId: id}).then(fetchExpenses)}>SAVE EXPENSE</button>
                        </div>
                    </Col>

                    {/* RIGHT SIDE: EXPENSE TABLE */}
                    <Col lg={8}>
                        <div style={glassBox} className="p-2">
                            <Table variant="dark" hover responsive className="m-0">
                                <thead>
                                    <tr className="text-info border-bottom border-secondary">
                                        <th className="p-3">ITEM</th>
                                        <th className="p-3">COST</th>
                                        <th className="p-3 text-end">ACTION</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {expenses.length > 0 ? expenses.map(e => (
                                        <tr key={e.id}>
                                            <td className="p-3">{e.title}</td>
                                            <td className="p-3 text-success fw-bold">Rs. {Number(e.amount).toLocaleString('en-IN')}</td>
                                            <td className="p-3 text-end">
                                                <Trash2 size={18} className="text-danger" style={{cursor:'pointer'}} onClick={() => deleteExpenseAPI(e.id).then(fetchExpenses)} />
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr><td colSpan="3" className="text-center py-5 opacity-50">No expenses recorded yet.</td></tr>
                                    )}
                                </tbody>
                            </Table>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

const trackerBg = {
    minHeight: '100vh', padding: '60px 0',
    backgroundImage: `linear-gradient(rgba(0, 8, 20, 0.85), rgba(0, 8, 20, 0.85)), url('http://googleusercontent.com/image_collection/image_retrieval/11873551620650473810_0')`,
    backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed', color: 'white'
};

const glassBox = { background: 'rgba(255, 255, 255, 0.03)', backdropFilter: 'blur(15px)', borderRadius: '25px', border: '1px solid rgba(255, 255, 255, 0.1)' };

export default ExpenseTracker;