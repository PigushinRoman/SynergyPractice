import jwt from "jsonwebtoken";
import 'dotenv/config';

const jwtAccessSecret = process.env.jwtAccessSecret;

//Генерирует токен для безсерверной авторизации
export function generateToken(userId)
{
    const payload = {id:userId};
    const accessOptions = {expiresIn:"1d"};
    const accessToken = jwt.sign(payload, jwtAccessSecret, accessOptions);
    return accessToken;
}


//Верифицирует токен.
//Вернёт токен если токен в порядке
export function decodeToken(token) 
{
  try{
    const decoded = jwt.verify(token, jwtAccessSecret);
    return decoded;
  } 
  catch (err){
    return false;
  }
}

export function verifyToken(token)
{
  try {
    const decoded = jwt.verify(token, jwtAccessSecret);
    if(decoded)
    {
      return true;
    }
  } catch (error) {
    return false;
  }
}