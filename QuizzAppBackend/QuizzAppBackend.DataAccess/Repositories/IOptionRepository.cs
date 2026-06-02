using QuizzAppBackend.Entites.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace QuizzAppBackend.DataAccess.Repositories
{
    public interface IOptionRepository
    {
        Task<List<Option>> GetAllOption();
        Task<Option> GetOptionById(int id);
        Task<Option> CreateOption(Option entity);
        Task DeleteOption(int id);
        Task<Option> UpdateOption (Option entity);
    }
}
