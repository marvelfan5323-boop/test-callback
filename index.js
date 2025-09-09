import express from "express";
const app = express();

app.use(express.json());

app.post("/callback", async(req, res) => {
  const response = await req.body;
  console.log("📥 Callback received:", response);
  
  res.status(200).json({
    received: true,
    timestamp: new Date().toISOString(),
    projectId: req.body?.projectId || 'unknown'
  });
});

app.listen(3000,()=>{
    console.log("Running");
})