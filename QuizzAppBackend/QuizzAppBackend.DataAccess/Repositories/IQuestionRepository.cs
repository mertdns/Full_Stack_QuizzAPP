using QuizzAppBackend.Entites.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QuizzAppBackend.DataAccess.Repositories
{
    public interface IQuestionRepository
    {
        Task<List<Question>> GetAllQuestion();
        Task<Question> GetQuestionById(int id);
        Task<Question> CreateQuestion(Question entity);
        Task DeleteQuestion(int id);
        Task<Question> UpdateQuestion(Question entity);
    }
}
