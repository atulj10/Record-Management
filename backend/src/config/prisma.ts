import { PrismaClient } from "@prisma/client";
import { supabase } from "./supabase";

const prisma = new PrismaClient(supabase.prisma);

export default prisma;
