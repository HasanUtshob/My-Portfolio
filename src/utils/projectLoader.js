import { portfolioData } from "../data/portfolioData";

export const projectLoader = ({ params }) => {
  const project = portfolioData.find((p) => p.id === parseInt(params.id));
  if (!project) {
    throw new Response("Project not found", { status: 404 });
  }
  return project;
};
