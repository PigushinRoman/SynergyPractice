import jwt from "jsonwebtoken";

const jwtAccessSecret = "JourneyDiaryJWTSecret";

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

export function setTokenToCookie(res,token)
{
    res.cookie("token",token,{
        sameSite:"Lax",
        httpOnly: true,
        secure: false,
        maxAge: 60 * 60 * 1000
    });
    return;
}