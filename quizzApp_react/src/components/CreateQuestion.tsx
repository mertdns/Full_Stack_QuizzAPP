import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";
import { CreateQuestionOption, CreateQuestionTitle } from "../store/questionSlice";
import { useNavigate } from "react-router";

export default function CreateQuestion() {
    const [questionTitle, setQuestionTitle] = useState("");
    const [options, setOptions] = useState(["", "", "", ""]);
    const [correctOption, setCorrectOption] = useState("");
    const dispatch: AppDispatch = useDispatch();
    const navigate = useNavigate();
    const lastCreatedQuestionId = useSelector((state: RootState) => state.question.lastCreatedQuestionId);

    const handleCreateQuestion = () => {
        if (!questionTitle || options.some(opt => !opt) || !correctOption) {
            alert("Lütfen tüm alanları doldurun.");
            return;
        }

        switch (correctOption.toLowerCase()) {
            case "a":
                setCorrectOption(options[0]);
                break;
            case "b":
                setCorrectOption(options[1]);
                break;
            case "c":
                setCorrectOption(options[2]);
                break;
            case "d":
                setCorrectOption(options[3]);
                break;
            default:
                alert("Doğru şık için a, b, c veya d girin.");
                return;
        }

        dispatch(CreateQuestionTitle({ text: questionTitle }))

        if (lastCreatedQuestionId) {
            options.map(opt => {
                dispatch(CreateQuestionOption({
                    label: opt,
                    isCorrect: opt === correctOption,
                    questionId: lastCreatedQuestionId
                }))
            })
            alert("Soru başarıyla oluşturuldu!");
        }

        navigate("/");
    }

    return (
        <div className="mx-auto text-center flex flex-col items-center gap-y-2">
            <input
                className="border-1 border-gray-300 rounded-xl px-4 py-2 w-full max-w-md mb-4"
                type="text"
                placeholder="Soru Başlığı"
                value={questionTitle}
                onChange={(e) => setQuestionTitle(e.target.value)}
            />
            <input
                type="text"
                className="border-1 border-gray-500 rounded-2xl px-2 py-1 text-gray-600 outline-0"
                placeholder="Seçenek 1"
                value={options[0]}
                onChange={(e) => {
                    const newOptions = [...options];
                    newOptions[0] = e.target.value;
                    setOptions(newOptions);
                }}
            />
            <input
                type="text"
                className="border-1 border-gray-500 rounded-2xl px-2 py-1 text-gray-600 outline-0"
                placeholder="Seçenek 2"
                value={options[1]}
                onChange={(e) => {
                    const newOptions = [...options];
                    newOptions[1] = e.target.value;
                    setOptions(newOptions);
                }}
            />
            <input
                type="text"
                className="border-1 border-gray-500 rounded-2xl px-2 py-1 text-gray-600 outline-0"
                placeholder="Seçenek 3"
                value={options[2]}
                onChange={(e) => {
                    const newOptions = [...options];
                    newOptions[2] = e.target.value;
                    setOptions(newOptions);
                }}
            />
            <input
                type="text"
                className="border-1 border-gray-500 rounded-2xl px-2 py-1 text-gray-600 outline-0"
                placeholder="Seçenek 4"
                value={options[3]}
                onChange={(e) => {
                    const newOptions = [...options];
                    newOptions[3] = e.target.value;
                    setOptions(newOptions);
                }}
            />
            <input
                type="text"
                className="border-1 border-green-400 rounded-2xl px-2 py-1 text-gray-600 outline-0"
                placeholder="Doğru şık (a,b,c,d)"
                value={correctOption}
                onChange={(e) => setCorrectOption(e.target.value)}
            />
            <button className="bg-blue-500 text-white px-4 py-2 rounded-xl mt-4 cursor-pointer" onClick={handleCreateQuestion}>
                Soru Oluştur
            </button>
        </div>
    );
}