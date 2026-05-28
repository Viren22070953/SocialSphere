const express=require('express');
const notificationController=require('../controllers/notification.controller');

const authMiddleware=require('../middlewares/auth.middleware');

const router=express.Router();

router.get("/",authMiddleware.authUser,notificationController.getNotifications);

router.put("/read/:id",authMiddleware.authUser,notificationController.markAsRead);

router.delete("/:id",authMiddleware.authUser,notificationController.deleteNotification);


module.exports=router;