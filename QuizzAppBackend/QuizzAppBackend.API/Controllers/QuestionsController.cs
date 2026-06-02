using AutoMapper;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using QuizzAppBackend.DataAccess.Repositories;
using QuizzAppBackend.DTO.DTOs.Question;
using QuizzAppBackend.Entites.Models;

namespace QuizzAppBackend.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class QuestionsController(IQuestionRepository questionRepository , IMapper _mapper) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<List<SelectQuestion>>> GetAllQuestions()
        {
            var questions = await questionRepository.GetAllQuestion();
            var result = _mapper.Map<List<SelectQuestion>>(questions);
            return Ok(result);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<SelectQuestion>> GetAllQuestionByID([FromRoute] int id)
        {
            var question = await questionRepository.GetQuestionById(id);
            var result = _mapper.Map<SelectQuestion>(question);
            return Ok(result);
        }

        [HttpPost]
        public async Task<ActionResult<SelectQuestion>> Post(DTOQuestion request)
        {
            var data = _mapper.Map<Question>(request);
            var result = await questionRepository.CreateQuestion(data);
            var dtoResult = _mapper.Map<SelectQuestion>(result);
            return Ok(dtoResult);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<SelectQuestion>> Put([FromRoute] int id, DTOQuestion request)
        {
            var data = _mapper.Map<Question>(request);
            data.ID = id;
            var result = await questionRepository.UpdateQuestion(data);
            var dtoResult = _mapper.Map<SelectQuestion>(result);
            return Ok(dtoResult);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete([FromRoute] int id)
        {
            await questionRepository.DeleteQuestion(id);
            return Ok();
        }   
    }
}
