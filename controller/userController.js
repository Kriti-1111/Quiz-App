const User = require("../model/UserModel");
const bcrypt = require ("bcrypt");
var jwt=require("jsonwebtoken")

function getUserController(req, res, next) {
  //res.send('with nodemon install');
  res.json ({
    name: "Salina",
    tech: ["Javascript", "Node.js"]
  });
}

  async function createUserController(req, res) {
    try{
    const name= req.body.name;
    const email=req.body.email;
    const password=req.body.password;

    if(!name || !email || !password){ //new ...............
      return res.status(400).json({
        message: "Please provide all the required fields",
      });
    }

    const existingUser= await User.findOne({email}); //7/25....code
    if (existingUser){
      return res.status(400).json({
        message: "User with this email already exists",
      });
    }

    const encryptPassword = await bcrypt.hash(password, 10);

    const data ={
        name,
        email,
        password: encryptPassword,

    };
    const user = new User(data);
    await user.save();

    res.status(201).json({
        message: "User Created successfully", 
        user: user,
    });
      
    }catch(error){
      res.status(500).json({
        message: "error message",
        error:error.message,      })
    }
  }
  //res.send('with nodemon install');

  async function loginHandleController (req, res){  //7/25 new code
    const {email, password}= req.body;
    if(!email || !password){ //new ...............
      return res.status(400).json({
        message: "Please provide all the required fields",
      });
    }

    const existingUser= await User.findOne({email}).select("+password"); //7/25....code
    if (!existingUser){
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const checkPassword= await bcrypt.compare(password, existingUser .password);

    if (checkPassword){
      const token=jwt.sign({
                          id:existingUser._id,
                          role: existingUser.role},
                        process.env.AUTH_SECRET_KEY,//"secretkey",
                        {
                          expiresIn:"1h",
                        }
                        );
      res.status(200).json({
        message: "Login Successfully",
        accessToken: token,
    });
    } else{
      res.status(400).json({
        message: "Invalid credential",
    });
    }
   }

   async function getUserListController(req, res){// 1 August
    const userList=await User.find();
    res.status(200).json({
      message: "User List",
      users:userList,
    });
   }
   
    module.exports= {
        getUserListController,
        getUserController,
        createUserController,
        loginHandleController,
    }

/**async function loginHandleController (req, res){
    cons (email, password);
} **/