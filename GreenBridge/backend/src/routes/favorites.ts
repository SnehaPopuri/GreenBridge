import express, { Response } from "express";
import Favorite from "../models/Favorite";
import Product from "../models/Product";
import { protect, AuthRequest } from "../middleware/auth";

const router = express.Router();

// Get all favorites for authenticated user
router.get("/", protect, async (req: AuthRequest, res: Response, next) => {
  try {
    const favorites = await Favorite.find({ user: req.user!._id })
      .populate("product")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: { favorites },
    });
  } catch (error) {
    next(error);
  }
});

// Add product to favorites
router.post("/", protect, async (req: AuthRequest, res: Response, next) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Check if already favorited
    const existingFavorite = await Favorite.findOne({
      user: req.user!._id,
      product: productId,
    });

    if (existingFavorite) {
      return res.status(400).json({
        success: false,
        message: "Product already in favorites",
      });
    }

    const favorite = await Favorite.create({
      user: req.user!._id,
      product: productId,
    });

    const populatedFavorite = await Favorite.findById(favorite._id).populate(
      "product"
    );

    res.status(201).json({
      success: true,
      message: "Product added to favorites",
      data: { favorite: populatedFavorite },
    });
  } catch (error) {
    next(error);
  }
});

// Remove product from favorites
router.delete("/:productId", protect, async (req: AuthRequest, res: Response, next) => {
  try {
    const { productId } = req.params;

    const favorite = await Favorite.findOneAndDelete({
      user: req.user!._id,
      product: productId,
    });

    if (!favorite) {
      return res.status(404).json({
        success: false,
        message: "Favorite not found",
      });
    }

    res.json({
      success: true,
      message: "Product removed from favorites",
    });
  } catch (error) {
    next(error);
  }
});

// Check if product is favorited
router.get("/check/:productId", protect, async (req: AuthRequest, res: Response, next) => {
  try {
    const { productId } = req.params;

    const favorite = await Favorite.findOne({
      user: req.user!._id,
      product: productId,
    });

    res.json({
      success: true,
      data: { isFavorite: !!favorite },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
