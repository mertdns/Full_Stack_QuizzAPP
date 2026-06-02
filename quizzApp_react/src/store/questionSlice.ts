import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { DTOOption, DTOQuestion, QuestionSlicetype } from "../types/main";
import axios from "axios";

export const GetAllQuestion = createAsyncThunk("GetAllQuestion", async() => {
    const response = await axios.get("https://localhost:7277/api/Questions");
    return response.data;
});

export const CreateQuestionTitle = createAsyncThunk("CreateQuestion", async(questionData: DTOQuestion) => {
    const response = await axios.post("https://localhost:7277/api/Questions", questionData);
    return response.data;
});

export const CreateQuestionOption = createAsyncThunk("CreateQuestionOption", async(optionData: DTOOption) => {
    const response = await axios.post(`https://localhost:7277/api/Options`, {
        label: optionData.label,
        isCorrect: optionData.isCorrect,
        questionId: optionData.questionId
    });
    return response.data;
});

const initialState: QuestionSlicetype = {
    questions: [],
    IsLoading: false,
    lastCreatedQuestionId: null
};

const questionSlice = createSlice({
    name: "question",
    initialState,
    reducers: {

    },
    extraReducers: builder => {
        builder.addCase(GetAllQuestion.fulfilled, (state, action) => {
            state.questions = action.payload;
            state.IsLoading = false;
        });
        builder.addCase(GetAllQuestion.pending, (state) => {
            state.IsLoading = true;
        });
        builder.addCase(GetAllQuestion.rejected, (state) => {
            state.IsLoading = false;
        }),
        builder.addCase(CreateQuestionTitle.fulfilled, (state, action) => {
            if (state.questions) {
                state.questions.push(action.payload);
            }
            state.lastCreatedQuestionId = action.payload.id;
            state.IsLoading = false;
        }),
        builder.addCase(CreateQuestionTitle.pending, (state) => {
            state.IsLoading = true;
        }),
        builder.addCase(CreateQuestionTitle.rejected, (state) => {
            state.IsLoading = false;
        }),
        builder.addCase(CreateQuestionOption.fulfilled, (state, action) => {
            const question = state.questions?.find(q => q.id === action.payload.questionId);
            if (question) {
                question.options.push(action.payload);
            }
            state.IsLoading = false;
        }),
        builder.addCase(CreateQuestionOption.pending, (state) => {
            state.IsLoading = true;
        }),
        builder.addCase(CreateQuestionOption.rejected, (state) => {
            state.IsLoading = false;
        })
    }
});

export const { } = questionSlice.actions;
export default questionSlice.reducer;