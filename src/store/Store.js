import { configureStore } from "@reduxjs/toolkit";
import modalReducer from './Modal';

const store=configureStore({
	reducer:{
		modal:modalReducer,
	}
})

export default store