import express from 'express';

import isAuthenticated from '../middlewares/isAuthenticated.js';
import {getCompanies, createCompany, getCompanyById, updateCompany, deleteCompany } from '../controllers/company.controll.js';


const router = express.Router();


router.route('/createCompany').post(isAuthenticated,createCompany);
router.route('/get').get(isAuthenticated,getCompanies);
router.route('/get/:id').get(isAuthenticated,getCompanyById);
router.route('/update/:id').put(isAuthenticated,updateCompany);
router.route('/delete/:id').delete(isAuthenticated,deleteCompany);


export default router;
