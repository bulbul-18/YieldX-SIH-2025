import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import axios from "axios"; // for calling ML server + weather API
import bodyParser from "body-parser";
import cors from "cors";

dotenv.config();

export { express, mongoose, dotenv, axios, bodyParser, cors };
