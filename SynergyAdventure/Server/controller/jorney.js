import { Jorney } from "../database/models/Jorney.js";
import { JorneyLocation } from "../database/models/Jorney_locations.js";
import { User } from "../database/models/User.js";

import { Op, fn,col } from "sequelize";

export async function createJorney(req,res){

    const {userId,journeyName,jorneyDescription,journeyPlaces} = req.body;
    const placesArray= JSON.parse(journeyPlaces);
    console.log(req.files);

    req.files.forEach((image,index) => {

        const id = image.fieldname.replace("image_","");
        const url = image.formattedPath;

        placesArray.forEach(place => {
            if(place.id == id)
            {
                place.image = url
            }
            else
            {
                if(typeof place.image !== "string")
                {
                    place.image = null;
                }
            }
        });
    });


    const jorney = await Jorney.create({
        userId:userId,
        title:journeyName,
        description:jorneyDescription
    });

    if(jorney)
    {
        const placesToInsert = placesArray.map(place => ({
            jorneyId: jorney.id,
            content: place,
        }));
        await JorneyLocation.bulkCreate(placesToInsert)
    }
    res.status(200).end();
}

export async function getAllJorneys(req,res) {

    const jorneys = await Jorney.findAll({
        attributes: {
            include: [
                [fn('strftime', '%d.%m.%Y %H:%M', col('Jorney.createdAt')), 'formattedCreatedAt']
            ]
        },
        include: [
            {
                model: User,
                attributes: ['fullname','avatar_url']
            }
        ]
    });


    res.status(200).json(
        {
            data:jorneys.map(jorney=>{
                return {
                    id:jorney.dataValues.id,
                    title:jorney.dataValues.title,
                    description:jorney.dataValues.description,
                    creator: {name:jorney.dataValues.User.fullname,avatar:jorney.dataValues.User.avatar_url},
                    createdAt: jorney.dataValues.formattedCreatedAt
                }
            })
        }
    )
}

export async function getJorney(req,res) {

    const {id} = req.params;
    
    const jorney = await Jorney.findOne({
        where:{id: id},
        attributes: {
            include: [
                [fn('strftime', '%d.%m.%Y %H:%M', col('Jorney.createdAt')), 'formattedCreatedAt']
            ]
        },
        include: [
            {
                model: User,
                attributes: ['fullname','avatar_url']
            }
        ]
    });

    const places = await JorneyLocation.findAll({
        where:{
            jorneyId: jorney.id
        }
    });

    const formattedPlaces = places.map(place=>{
        return {
            placeName: place.content.title,
            placeDescription: place.content.description,
            placeImage: place.content.image,
            placeCost: place.content.cost,
            placeGrades:{
                comfort: place.content.comfort,
                safety: place.content.comfort,
                population: place.content.population,
                vegitation: place.content.vegitation,
            }
        }
    })

    const data = {
        id:jorney.dataValues.id,
        title:jorney.dataValues.title,
        description:jorney.dataValues.description,
        creator: {name:jorney.dataValues.User.fullname,avatar:jorney.dataValues.User.avatar_url},
        createdAt: jorney.dataValues.formattedCreatedAt,
        places: JSON.stringify(formattedPlaces)
    }

    res.status(200).json(data);



}