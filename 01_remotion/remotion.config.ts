import { Config } from "@remotion/cli/config";

/**
 * Hardware-tuned Remotion config for secondary laptop:
 *   CPU: AMD Ryzen 3 7320U (4C/8T) | RAM: 8 GB (~7.24 GB usable) | GPU: Integrated Radeon (512 MB, no CUDA)
 *   Disk: D:\ ~70.6 GB free
 *
 * Keeps memory footprint low, avoids 4K/ProRes bloat, and sticks to crisp H.264 CPU encoding.
 */
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(90);
Config.setConcurrency(1);
Config.setCodec("h264");
Config.setPixelFormat("yuv420p");
Config.setOverwriteOutput(true);
Config.setTimeoutInMilliseconds(60000);
