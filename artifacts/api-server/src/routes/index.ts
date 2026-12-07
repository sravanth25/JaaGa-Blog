import { Router, type IRouter } from "express";
import healthRouter from "./health";
import postsRouter from "./posts";
import sitemapRouter from "./sitemap";
import chatRouter from "./chat";
import leadsRouter from "./leads";

const router: IRouter = Router();

router.use(healthRouter);
router.use(postsRouter);
router.use(chatRouter);
router.use(leadsRouter);

export default router;

export { sitemapRouter };
