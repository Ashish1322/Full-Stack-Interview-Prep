

async function getUser(req,res)
{
    return res.json(
        {
            "success": true,
            "user": {
                "name": "Ashish",
                "email": "Kumar"
            }
        }
    )
}

export {getUser}