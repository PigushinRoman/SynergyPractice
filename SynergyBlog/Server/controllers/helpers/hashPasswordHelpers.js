import bcrypt from "bcrypt";
import 'dotenv/config';

const secretSalt = process.env.hashSecret;


//Методы для хэширования/сравнения паролей

export async function hashPassword(plainPassword) 
{
  const saltRounds = 10;
  const combinedPassword = plainPassword + secretSalt;
  const hash = await bcrypt.hash(combinedPassword, saltRounds);
  return hash;
}

export async function comparePassword(plainPassword, hashedPassword) 
{
  const combinedPassword = plainPassword + secretSalt;
  const match = await bcrypt.compare(combinedPassword, hashedPassword);
  return match;
}

