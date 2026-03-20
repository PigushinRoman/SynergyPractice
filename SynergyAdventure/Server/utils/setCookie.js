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

export async function logout(req,res) {
    res.clearCookie("token", {
        sameSite: "Lax",
        httpOnly: true,
        secure: false
    });
    res.end();
    return;
}