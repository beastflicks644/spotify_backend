const musicModel = require('../models/music.model')
const {uploadFile}=require('../services/storage.service')
const albumModel=require('../models/album.model')
const jwt = require('jsonwebtoken')

async function createMusic(req, res) {
 

    const {title}=req.body;
    const file=req.file;

    const result= await uploadFile(file.buffer.toString('base64'))

    const music=await musicModel.create({
        uri:result.url,
        title,
        artist:req.user.id
    })

    res.status(201).json({
        message:"Music Created Successfully",
        music:{
            id:music._id,
            uri:music.uri,
            title:music.title,
            artist:music.artist
        }
    })
   
}

async function createAlbum(req,res)
{
    
        const{title,musicIds}=req.body;
        const album=await albumModel.create({ 
            title,
            musics:musicIds,
            artist:req.user.id
        })

        res.status(201).json({
            message:"Album Created Successfully",
            album:{
                id:album._id,
                title:album.title,
                musics:album.musics,
                artist:album.artist
            }
        })
        
    
}

async function getAllMusics(req,res)
{
    const musics=await musicModel.find().skip(2).limit(20).populate('artist','username email')

    res.status(200).json({
        message:"Music fetched successfully",
        musics:musics
    })
         
}
async function getAllAlbums(req,res)
{
    const albums=await albumModel.find().select('title artist ').populate('artist','username email')
    res.status(200).json({
        message:"Albums fetched successfully",
        albums:albums
    })
}
async function getAlbumById(req,res)
{
    const albumId=req.params.id;
    const album=await albumModel.findById(albumId).populate('artist','username email')
    return res.status(200).json({
        message:"Album fetched successfully",
        album:album
    })
}
module.exports={createMusic,createAlbum,getAllMusics,getAllAlbums,getAlbumById}