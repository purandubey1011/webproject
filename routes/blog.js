const express = require('express')
const blogs = require('../data/blogs')
const router = express.Router()

router.get('/',(req,res)=>{
    res.render('home');
})

router.get('/blog',(req,res)=>{
    res.render('blogHome', {
        blogs: blogs
    });
})


router.get('/blogpost/:slug',(req,res)=>{
    const blog = blogs.find((e)=> e.slug === req.params.slug)
    if(!blog) return res.status(404).send('Blog post not found')

    res.render('blogPage', {
      title: blog.title,
      content: blog.content
    });
})

module.exports= router
