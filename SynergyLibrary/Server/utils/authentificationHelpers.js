import jwt from "jsonwebtoken";

const jwtAccessSecret = "synergy-library-jwt-secret";

export function generateToken(userId)
{
    const payload = {id:userId};
    const accessOptions = {expiresIn:"1d"};
    const accessToken = jwt.sign(payload, jwtAccessSecret, accessOptions);
    return accessToken;
}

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