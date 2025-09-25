import { Box, Button, Paper, TextField, Typography } from '@mui/material'
import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const Edit = () => {

     const { id } = useParams(); 
  const navigate = useNavigate();
  const [product, setProduct] = useState({
     img_url: '',
    title: '',
    content: ''
   
  });
 
    useEffect(() => {
    axios.get(`http://localhost:3001/get/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error("Error loading product", err));
  }, [id]);

    const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({ ...prev, [name]: value }));
  };

    const handleUpdate = () => {
    axios.put(`http://localhost:3001/editp/${id}`, product)
      .then(res => {
        alert("Product updated successfully!");
        navigate('/'); 
      })
      .catch(err => console.error("Error updating product", err));
  };

  return (
    <div>
        
      <Paper elevation={3} sx={{ padding: 4, maxWidth: 600, margin: 'auto', marginTop: 5 }}>
      <Typography variant="h5" gutterBottom>Edit Product</Typography>
      
      <Box display="flex" flexDirection="column" gap={2}>
       <TextField label="image URL" name="image" value={product.img_url} onChange={handleChange}/>
       <TextField label="Title" name="title" value={product.title} onChange={handleChange}/>
       <TextField label="Description" name="description" value={product.content} onChange={handleChange}/>
      
        <Button variant="contained" onClick={handleUpdate}>
          Save Changes
        </Button>
      </Box>
    </Paper>
    </div>
  )
}

export default Edit