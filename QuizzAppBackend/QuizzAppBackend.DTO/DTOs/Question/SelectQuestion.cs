using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using QuizzAppBackend.DTO.DTOs.Option;
using QuizzAppBackend.Entites.Models;

namespace QuizzAppBackend.DTO.DTOs.Question
{
    public class SelectQuestion
    {
        public int ID { get; set; }
        public string Text { get; set; }
        
        public List<SelectOption> Options { get; set; }

    }
}
