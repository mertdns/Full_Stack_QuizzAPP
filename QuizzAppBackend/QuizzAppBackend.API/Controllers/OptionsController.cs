using AutoMapper;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using QuizzAppBackend.DataAccess.Concrete;
using QuizzAppBackend.DataAccess.Repositories;
using QuizzAppBackend.DTO.DTOs.Option;
using QuizzAppBackend.DTO.DTOs.Question;
using QuizzAppBackend.Entites.Models;

namespace QuizzAppBackend.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OptionsController(IOptionRepository optionRepository, IMapper _mapper) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<List<DTOOption>>> GetAllQuestions()
        {
            var options = await optionRepository.GetAllOption();
            var result = _mapper.Map<List<DTOOption>>(options); 
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<DTOOption>> GetAllQuestionByID([FromRoute] int id)
        {
            var option = await optionRepository.GetOptionById(id);
            var result = _mapper.Map<DTOOption>(option);
            return Ok(result);
        }

        [HttpPost]
        public async Task<ActionResult<DTOOption>> Post(DTOOption request)
        {
            var data = _mapper.Map<Option>(request);
            var result = await optionRepository.CreateOption(data);
            var dtoResult = _mapper.Map<DTOOption>(result);
            return Ok(dtoResult);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<DTOOption>> Put([FromRoute] int id, DTOOption request)
        {
            var data = _mapper.Map<Option>(request);
            data.ID = id;
            var result = await optionRepository.UpdateOption(data);
            var dtoResult = _mapper.Map<DTOOption>(result);
            return Ok(dtoResult);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete([FromRoute] int id)
        {
            await optionRepository.DeleteOption(id);
            return Ok();
        }
    }
}
