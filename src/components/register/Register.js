import React from 'react'
import { Box, Button } from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';
import { Link } from 'react-router-dom';
function Register() {
  return (
    <>
         {/* login-container */}
         <Box className='login-container' sx={{display:'flex', width:'100%'}}>
    
             {/* right-side */}
            <Box className="left-section" sx={{height:'100vh', background:"#ffffffff", width:'50%', display:"flex", flexDirection:"column", justifyContent:'center', alignItems:"center", gap:'30px' }}>
              <Box class>
                <h1>Sign Up</h1>
              </Box>
              {/* Form */}
              <Box className="form" sx={{display:"flex", flexDirection:"column", gap:"10px"}}>
                 <input 
                 style={{width:'500px', padding:'12px', borderRadius:'5px', outlineColor:'#465FFF', border:'1px solid #e9e5e5ff'}}
    
                 type='text' placeholder='Enter your name' required/>

                 <input 
                 style={{width:'500px', padding:'12px', borderRadius:'5px', outlineColor:'#465FFF', border:'1px solid #e9e5e5ff'}}
    
                 type='email' placeholder='Enter your email' required/>
    
                 <input
                  style={{width:'500px', padding:'12px', border:'1px solid #e9e5e5ff', borderRadius:'5px', outlineColor:'#465FFF',}} 
    
                  type='password' placeholder='Enter your password' required/>
    
                 <Button variant="contained" sx={{textTransform: 'capitalize'}}>Sign Up</Button>
              </Box>

            </Box>
    
            {/* left-side */}
            <Box className="right-section" sx={{display: { xs: 'none', sm: 'flex', md: 'flex', lg: 'flex' }, flexDirection:'column' ,justifyContent:'center', alignItems:'center', gap: 2, height:'100vh', background:"#161950", width:'50%'}}>
              
              <Box sx={{display:'flex', justifyContent:'center', alignItems:'center', gap:2}}>
                <Box sx={{bgcolor:'#1976D2', borderRadius:2, padding:'3px'}}>
                   <BarChartIcon sx={{color:'#ffff', fontSize:38}}/>
                </Box>
                
                <h1 style={{color:'white'}}>Invoice Application</h1>
              </Box>
              <p style={{color:'#98a2b3', textAlign:'center', fontSize:'18px'}}>Welcome to invoice generater, you can use it<br /> without any charges.</p>
            </Box>
         </Box>
    </>
  )
}

export default Register