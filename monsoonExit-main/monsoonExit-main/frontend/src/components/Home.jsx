//Create the Home UI for the BlogAPP(Cards are preferrred; You may choose your UI preference )
import { Button, Card, CardActions, CardContent, CardMedia, Grid, Typography } from '@mui/material';
import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

const Home = () => {
  const [product, setProduct] = useState([]);


useEffect(() => {
      fetchProducts();
    }, [])

     const navigate = useNavigate()

    const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:3001/get')
      setProduct(res.data);
    } catch (err) {
      console.error('Error fetching  items:', err)
    }

  }



     const removeFromCart = async (id) => {
    try {
      await axios.delete("http://localhost:3001/removep/"+id)
      setProduct(product.filter(val => val._id !== _id))
    } catch (err) {
      console.error('Error removing item:', err)
    }
    window.location.reload()
  
  }
  return (
    <div>
      <br /><br /><br />
        <Grid container spacing={2}>
             {product.map((val)=>{
                 return(
                   
                   <Grid key={val.id} item xs={12} sm={6} md={4} >
               <Card sx={{ maxWidth: 500 }}>
             <CardMedia
               sx={{ height: 300 }}
               image={val.img_url}
               title="Image"
             />
             <CardContent>
               <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {val.title}
               </Typography>
               <Typography gutterBottom variant="h5" component="div">
                   {val.content}
               </Typography>
             </CardContent>
      <CardActions sx={{ justifyContent: "space-between" }}>
        <Button size="small" variant="contained" color="secondary" onClick={() => navigate(`/edit/${val._id}`)} sx={{ marginRight: "auto" }}  >update</Button>
     <Button size="small"  variant="contained" color="secondary" onClick={() =>removeFromCart(val._id)} sx={{ marginLeft: "auto" }}  >delete</Button>
      </CardActions>
    </Card>
    </Grid>
    )
      })}
      
      </Grid>


    </div>
  )
}

export default Home

//Write your code here