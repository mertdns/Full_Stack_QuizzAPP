using Microsoft.EntityFrameworkCore;
using QuizzAppBackend.DataAccess.Context;
using QuizzAppBackend.DataAccess.Repositories;
using QuizzAppBackend.Entites.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection.Metadata.Ecma335;
using System.Text;
using System.Threading.Tasks;

namespace QuizzAppBackend.DataAccess.Concrete
{
    public class QuestionRepository(QuizzAppContext _context) : IQuestionRepository
    {
        public async Task<Question> CreateQuestion(Question entity)
        {
            await _context.Questions.AddAsync(entity);
            await _context.SaveChangesAsync();
            return entity;
        }

        public async Task DeleteQuestion(int id)
        {
            var entity = await GetQuestionById(id);
            _context.Questions.Remove(entity);
            await _context.SaveChangesAsync();
        }

        public async Task<List<Question>> GetAllQuestion()
        {
            return await _context.Questions.Include(x => x.Options).ToListAsync();
        }

        public async Task<Question> GetQuestionById(int id)
        {
            var question = await _context.Questions.Include(x => x.Options).FirstOrDefaultAsync(x => x.ID == id);
            return question;
        }

        public async Task<Question> UpdateQuestion(Question entity)
        {
            _context.Questions.Update(entity);
            await _context.SaveChangesAsync();
            return entity;
        }
    }
}
