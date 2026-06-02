using AutoMapper;
using QuizzAppBackend.DTO.DTOs.Option;
using QuizzAppBackend.Entites.Models;

namespace QuizzAppBackend.API.Mapping
{
    public class OptionMap : Profile
    {
        public OptionMap()
        {
            CreateMap<DTOOption, Option>().ReverseMap();
            CreateMap<SelectOption, Option>().ReverseMap();
        }
    }
}
