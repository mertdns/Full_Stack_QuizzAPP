using Microsoft.EntityFrameworkCore;
using QuizzAppBackend.DataAccess.Context;
using QuizzAppBackend.DataAccess.Repositories;
using QuizzAppBackend.Entites.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QuizzAppBackend.DataAccess.Concrete
{
    public class OptionRepository(QuizzAppContext _context) : IOptionRepository
    {
        public async Task<Option> CreateOption(Option entity)
        {
            await _context.Options.AddAsync(entity);
            await _context.SaveChangesAsync();
            return entity;
        }

        public async Task DeleteOption(int id)
        {
            var entity = await GetOptionById(id);
            _context.Options.Remove(entity);
            await _context.SaveChangesAsync();
        }

        public async Task<List<Option>> GetAllOption()
        {
            return await _context.Options.Include(x => x.Question).ToListAsync();
        }

        public async Task<Option> GetOptionById(int id)
        {
            var option = await _context.Options.Include(x => x.Question).FirstOrDefaultAsync(x => x.ID == id);
            return option;
        }

        public async Task<Option> UpdateOption(Option entity)
        {
            _context.Options.Update(entity);
            await _context.SaveChangesAsync();
            return entity;
        }
    }
}
