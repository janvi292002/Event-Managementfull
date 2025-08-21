import React, { useState } from 'react';
import api from '../api/axios';

const CreateEvent = () => {
    const [formData, setFormData] = useState({
        organizationId: '',
        title: '',
        description: '',
        date: '',
        timeStart: '',
        timeEnd: '',
        createdBy: '',
        sections: [],
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/events', formData);
            alert('Event created!');
            console.log(res.data);
        } catch (err) {
            console.error('Error:', err.response?.data || err.message);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="organizationId" placeholder="Organization ID" onChange={handleChange} />
            <input name="createdBy" placeholder="Created By (User ID)" onChange={handleChange} />
            <input name="title" placeholder="Event Title" onChange={handleChange} />
            <input name="description" placeholder="Description" onChange={handleChange} />
            <input name="date" type="date" onChange={handleChange} />
            <input name="timeStart" placeholder="Start Time" onChange={handleChange} />
            <input name="timeEnd" placeholder="End Time" onChange={handleChange} />
            <button type="submit">Create Event</button>
        </form>
    );
};

export default CreateEvent;