using Nethereum.Web3;
using Nethereum.Contracts;
using Nethereum.Hex.HexTypes;

namespace Web3DocumentVerifier.Services
{
    public class BlockchainService
    {
        private readonly IConfiguration _config;
        private readonly Web3 _web3;
        private readonly string _contractAddress;
        private readonly Contract? _contract;

        private const string ContractABI = @"[{""inputs"":[{""internalType"":""string"",""name"":""hash"",""type"":""string""}],""name"":""registerDocument"",""outputs"":[],""stateMutability"":""nonpayable"",""type"":""function""},{""anonymous"":false,""inputs"":[{""indexed"":false,""internalType"":""string"",""name"":""hash"",""type"":""string""},{""indexed"":false,""internalType"":""address"",""name"":""uploader"",""type"":""address""},{""indexed"":false,""internalType"":""uint256"",""name"":""timestamp"",""type"":""uint256""}],""name"":""DocumentRegistered"",""type"":""event""},{""inputs"":[{""internalType"":""string"",""name"":"""",""type"":""string""}],""name"":""documents"",""outputs"":[{""internalType"":""string"",""name"":""hash"",""type"":""string""},{""internalType"":""address"",""name"":""uploader"",""type"":""address""},{""internalType"":""uint256"",""name"":""timestamp"",""type"":""uint256""}],""stateMutability"":""view"",""type"":""function""},{""inputs"":[{""internalType"":""string"",""name"":""hash"",""type"":""string""}],""name"":""verifyDocument"",""outputs"":[{""internalType"":""bool"",""name"":""exists"",""type"":""bool""},{""internalType"":""address"",""name"":""uploader"",""type"":""address""},{""internalType"":""uint256"",""name"":""timestamp"",""type"":""uint256""}],""stateMutability"":""view"",""type"":""function""}]";

        public BlockchainService(IConfiguration config)
        {
            _config = config;
            var rpcUrl = _config["Blockchain:RpcUrl"] ?? "https://polygon-amoy.g.alchemy.com/v2/demo";
            _contractAddress = _config["Blockchain:ContractAddress"] ?? "";
            
            _web3 = new Web3(rpcUrl);
            
            if (!string.IsNullOrEmpty(_contractAddress))
            {
                _contract = _web3.Eth.GetContract(ContractABI, _contractAddress);
            }
        }

        public async Task<string?> RegisterDocumentOnChain(string hash, string privateKey)
        {
            if (string.IsNullOrEmpty(_contractAddress))
                return null;

            try
            {
                var account = new Nethereum.Web3.Accounts.Account(privateKey);
                var web3 = new Web3(account, _config["Blockchain:RpcUrl"]);
                var contract = web3.Eth.GetContract(ContractABI, _contractAddress);
                
                var registerFunction = contract.GetFunction("registerDocument");
                var txHash = await registerFunction.SendTransactionAsync(account.Address, hash);
                
                return txHash;
            }
            catch
            {
                return null;
            }
        }

        public async Task<(bool exists, string uploader, long timestamp)?> VerifyDocumentOnChain(string hash)
        {
            if (string.IsNullOrEmpty(_contractAddress) || _contract == null)
                return null;

            try
            {
                var verifyFunction = _contract.GetFunction("verifyDocument");
                var result = await verifyFunction.CallDeserializingToObjectAsync<VerifyResult>(hash);
                
                return (result.Exists, result.Uploader, result.Timestamp);
            }
            catch
            {
                return null;
            }
        }

        public bool IsConfigured()
        {
            return !string.IsNullOrEmpty(_contractAddress);
        }

        private class VerifyResult
        {
            public bool Exists { get; set; }
            public string Uploader { get; set; } = string.Empty;
            public long Timestamp { get; set; }
        }
    }
}
