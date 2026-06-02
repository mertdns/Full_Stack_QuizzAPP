using AutoMapper;
using QuizzAppBackend.DTO.DTOs.Question;
using QuizzAppBackend.Entites.Models;

namespace QuizzAppBackend.API.Mapping
{
    public class QuestionMap : Profile
    {
        public QuestionMap()
        {
            CreateMap<DTOQuestion, Question>().ReverseMap();
            CreateMap<SelectQuestion, Question>().ReverseMap();
        }
    }
}
