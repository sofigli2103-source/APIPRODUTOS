const CategoriaModel = require('../models/categoriaModel');

const categoriaController = {
    criarCategoria: async (req, res) => {
            try {
            const { codigo,descricao } = req.body;
            //validação simples dos campos obrigatórios
            if(!codigo || !descricao) { // dados a serem preenchidos mo postman (req.body)
                return res.status(400).json({
                    sucesso: false,
                    mensagem:" todos os campos (codigo,nome.qtde e preco) são obrigatórios!"
                });
            }

            //transformar e calcular dados
            const codigoConvertido = Number(codigo);
            const descricaoMaiuscula = String(descricao).toUpperCase();

        const novaCategoria = await CategoriaModel.create({
        data: { // json
          codigo: codigoConvertido,
          descricao: descricaoMaiuscula
        }
      });

      return res.status(201).json({
        sucesso: true, categoria: novaCategoria
    });
} catch (error){
    if ( error.code === 'P2022'){
        return res.status(409).json({
            sucesso: false,
            mensagem: 'esta categoria já existe'
        })
    }

   
      return res.status(500).json({
        sucesso: false,
        erro: error.message
    });
    }
    
  },

  listarCategoria: async (req, res) => {
    try {
      const categoria= await CategoriaModel.findMany();
      return res.status(200).json({
        sucesso: true,
         categoria
        });
    }catch (error) {
      return res.status(500).json({
        sucesso: false, 
        erro: error.message
    });
    }
  
},

atualizarCategoria: async (req, res) => {
        try {
            const { id } = req.params;
            const { descricao } = req.body;

            if (!descricao) {
                return res.status(400).json({
                    sucesso: false,
                    mensagem: "O campo descricao é obrigatório!"
                });
            }

            const idConvertido = Number(id); 
            const descricaoMaiuscula = String(descricao).toUpperCase();

            const categoriaAtualizada = await CategoriaModel.update({
                where: {
                    id: idConvertido
                },
                data: {
                    descricao: descricaoMaiuscula
                }
            });

            return res.status(200).json({
                sucesso: true,
                mensagem: "Categoria atualizada com sucesso!",
                categoria: categoriaAtualizada
            });
        } catch (error) {
            return res.status(500).json({
                sucesso: false,
                erro: error.message
            });
        }
    },

    deletarCategoria: async (req, res) => {
        try {
            const { id } = req.params;

            const categoriaDeletada = await CategoriaModel.delete({
                where: {
                    id: Number(id) 
                }
            });

            return res.status(200).json({
                sucesso: true,
                mensagem: "Categoria excluída com sucesso!",
                categoria: categoriaDeletada
            });
        } catch (error) {
            if (error.code === 'P2025'){
                return res.status(404).json({
                sucesso: false,
                mensagem:'cateoria não encintrada'
        
            });
        }
        if (error.code === 'P2003'){
        add

            })
        }
    }
};    

module.exports = categoriaController;