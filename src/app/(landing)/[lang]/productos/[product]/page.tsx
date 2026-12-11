import { landingRoute } from "@/components/product/landingRoute";

const route = landingRoute("productos");

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
