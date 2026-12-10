

async function isAuth(req,res,next)
{
    try {
        const token = req.headers["auth"]
        if(!token)
        {
            return res.status(500).json(
            {
                "status": false,
                "error": "Unauthorised"
            }
            )
        }
        return next()
    }
    catch(err)
    {
        return res.status(500).json(
            {
                "status": false,
                "error": err
            }
        )
    }
}


export {isAuth}