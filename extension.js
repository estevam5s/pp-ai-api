const vscode = require("vscode");
const fs = require("fs");

const gen = require("./scripts/generate");
const template = require("./scripts/templates");

/**
 * @param {vscode.ExtensionContext} context
*/

function activate(context) {
  console.log("Active");
  context.subscriptions.push(
    vscode.commands.registerCommand("pp-ai-api.createPythonProject", async () => {
      let currentDirectory = vscode.workspace.workspaceFolders[0].uri.path;
      if (currentDirectory != null) {
        try {
          const options = [
            "Basic",
            "Installable Package",
            "Python Scientific Calculator",
            "Calculadora em Python com BD",
            "Flask-App: Basic",
            "Flask-App: Advanced",
            "Flask-App: Big Data Initial",
            "CPP and Flask",
            "Projeto em Python com DevOPS",
            "Calculadora Científica",
            "Autenticação de Usuário",
            "Biblioteca API Restful",
            "Restaurante API Restful",
            "Senior Project: Senior Flask",
            "Data Scientist Pro",
            "Automatização de Tarefas com Ciência de Dados e Docker",
            "Projeto em análise de dados",
            "Sistema de Gestão de Dados Utilizando Estrutura de Dados Flexível com DevOps e Machine Learning",
            "API de Gerenciamento de Dados com FastAPI e DevOps",
          ];
          console.log(options);
          const quickPick = vscode.window.createQuickPick();
          quickPick.items = options.map((label) => ({ label }));
          quickPick.onDidChangeSelection(async ([{ label }]) => {
            const folderName = await vscode.window.showInputBox();
            if (folderName != null && folderName.length != 0) {
              switch (label) {
                case "Basic": {
                  createBasicStructure(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Installable Package": {
                  createSinglePackage(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Flask-App: Basic": {
                  createBasicFlaskAppStructure(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Python Scientific Calculator": {
                  createScientificCalculator(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Calculadora em Python com BD": {
                  createScientificCalculatorProject(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Flask-App: Advanced": {
                  createAdvancedFlaskAppStructure(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Flask-App: Big Data Initial": {
                  createBigDataProject(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Projeto em Python com DevOPS": {
                  createDevOpsProject(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Senior Project: Senior Flask": {
                  createSeniorFlaskProject(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "CPP and Flask": {
                  createProjectCPP(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Restaurante API Restful": {
                  createBeachRestaurantProject(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Biblioteca API Restful": {
                  createLibraryAPIProject(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Autenticação de Usuário": {
                  createFlaskAuthProject(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Calculadora Científica": {
                  createScientificCalculatorFlaskDevOpsProject(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Data Scientist Pro": {
                  createDataScienceProject(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Automatização de Tarefas com Ciência de Dados e Docker": {
                  createDataScienceAutomationProject(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Projeto em análise de dados": {
                  createDataAnalysisProject(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "Sistema de Gestão de Dados Utilizando Estrutura de Dados Flexível com DevOps e Machine Learning": {
                  createDataStructureProject(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
                case "API de Gerenciamento de Dados com FastAPI e DevOps": {
                  createFastAPIProject(
                    currentDirectory + "/" + folderName,
                    folderName
                  );
                  break;
                }
              }
            } else vscode.window.showErrorMessage("Enter a valid project name");
            quickPick.hide();
          });
          quickPick.show();
          quickPick.onDidHide(() => quickPick.dispose());
        } catch (err) {
          console.log(err);
          vscode.window.showInformationMessage("Unexpected Error Occured");
        }
      } else
        vscode.window.showInformationMessage("Not valid directory selected");
    })
  );
}
exports.activate = activate;


function deactivate() {}


function createBasicStructure(folderPath, projectName) {
  console.log(folderPath);
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
    gen.genGitIgnore(folderPath);
    gen.genFiles(folderPath, `${projectName}.py`, template.projectNamePyHelp);
    gen.genLicense(folderPath);
    gen.genReadMe(folderPath, projectName);
    gen.genFiles(folderPath, "setup.py");
    gen.genFiles(folderPath, "tests.py");
    gen.genEnvironment(folderPath);
  } else {
    alreadyExistsMessage(folderPath);
  }
}


function createSinglePackage(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);

    fs.mkdirSync(`${folderPath}/app`);
    gen.genFiles(`${folderPath}/app`, "__init__.py", template.initHelp);
    gen.genFiles(
      `${folderPath}/app`,
      `${projectName}.py`,
      template.projectNamePyHelp
    );
    gen.genFiles(`${folderPath}/app`, "helpers.py");

    fs.mkdirSync(`${folderPath}/tests`);
    gen.genFiles(`${folderPath}/tests`, "tests.py");
    gen.genFiles(`${folderPath}/tests`, "helpers_tests.py");

    gen.genGitIgnore(folderPath);
    gen.genLicense(folderPath);
    gen.genReadMe(folderPath, projectName);
    gen.genFiles(folderPath, "setup.py");
    gen.genEnvironment(folderPath);
  } else {
    alreadyExistsMessage(folderPath);
  }
}


function createBasicFlaskAppStructure(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
    fs.mkdirSync(`${folderPath}/app`);
    gen.genFiles(`${folderPath}/app`, "__init__.py", template.initHelp);
    gen.genFiles(
      `${folderPath}/app`,
      `${projectName}.py`,
      template.flaskTemplate
    );
    gen.genFiles(`${folderPath}/app`, "views.py");
    gen.genFiles(`${folderPath}/app`, "models.py");
    gen.genFiles(`${folderPath}/app`, "helpers.py");

    fs.mkdirSync(`${folderPath}/app/static`);
    gen.genFiles(`${folderPath}/app/static`, "main.css");

    fs.mkdirSync(`${folderPath}/app/templates`);
    gen.genFiles(`${folderPath}/app/templates`, "index.html");

    gen.genFiles(
      folderPath,
      "config.py",
      "# All your permanent configurations goes here."
    );
    gen.genGitIgnore(folderPath);
    gen.genLicense(folderPath);
    gen.genReadMe(folderPath, projectName);
    gen.genEnvironment(folderPath);
  } else {
    alreadyExistsMessage(folderPath);
  }
}


function createBasicFlaskAppStructure(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
    fs.mkdirSync(`${folderPath}/app`);
    gen.genFiles(`${folderPath}/app`, "__init__.py", template.initHelp);
    gen.genFiles(
      `${folderPath}/app`,
      `${projectName}.py`,
      template.flaskTemplate
    );
    gen.genFiles(`${folderPath}/app`, "views.py");
    gen.genFiles(`${folderPath}/app`, "models.py");
    gen.genFiles(`${folderPath}/app`, "helpers.py");

    fs.mkdirSync(`${folderPath}/app/static`);
    gen.genFiles(`${folderPath}/app/static`, "main.css");

    fs.mkdirSync(`${folderPath}/app/templates`);
    gen.genFiles(`${folderPath}/app/templates`, "index.html");

    gen.genFiles(
      folderPath,
      "config.py",
      "# All your permanent configurations goes here."
    );
    gen.genGitIgnore(folderPath);
    gen.genLicense(folderPath);
    gen.genReadMe(folderPath, projectName);
    gen.genEnvironment(folderPath);
  } else {
    alreadyExistsMessage(folderPath);
  }
}


function createScientificCalculator(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
    
    // Criando a pasta app
    fs.mkdirSync(`${folderPath}/app`);
    
    // Criando a pasta helpers
    fs.mkdirSync(`${folderPath}/app/helpers`);
    gen.genFiles(`${folderPath}/app/helpers`, "__init__.py");
    gen.genFiles(`${folderPath}/app/helpers`, "math_functions.py", template.mathFunctions);
    gen.genFiles(`${folderPath}/app/helpers`, "vector.py", template.vector);
    
    // Criando a pasta models
    fs.mkdirSync(`${folderPath}/app/models`);
    gen.genFiles(`${folderPath}/app/models`, "__init__.py");
    gen.genFiles(`${folderPath}/app/models`, "calculator.py", template.calculator);
    
    // Criando a pasta tests
    fs.mkdirSync(`${folderPath}/tests`);
    gen.genFiles(`${folderPath}/tests`, "__init__.py");
    gen.genFiles(`${folderPath}/tests`, "test_calculator.py", template.testCalculator);
    
    // Criando os demais arquivos
    gen.genGitIgnore(folderPath);
    gen.genLicense(folderPath);
    gen.genReadMe(folderPath, projectName);
    gen.genFiles(folderPath, "setup.py");
    gen.genEnvironment(folderPath);
  } else {
    alreadyExistsMessage(folderPath);
  }
}


async function createScientificCalculatorProject(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    // Criando diretórios principais do projeto
    fs.mkdirSync(folderPath);
    fs.mkdirSync(`${folderPath}/app`);
    fs.mkdirSync(`${folderPath}/tests`);
    fs.mkdirSync(`${folderPath}/src`);

    // Criando arquivos iniciais do projeto
    gen.genFiles(`${folderPath}/app`, "__init__.py", template.initHelp);
    gen.genFiles(`${folderPath}/app`, `${projectName}.py`, template.projectNamePyHelp);
    gen.genFiles(`${folderPath}/app`, "helpers.py");

    // Criando arquivos de teste do projeto
    gen.genFiles(`${folderPath}/tests`, "tests.py");
    gen.genFiles(`${folderPath}/tests`, "helpers_tests.py");

    // Criando arquivos de DevOps do projeto
    gen.genFiles(folderPath, "Makefile");
    gen.genDockerfile(folderPath, "Python");
    gen.genDockerComposeFile(folderPath, "Python", "PostgreSQL");

    // Criando arquivos de banco de dados PostgreSQL
    fs.mkdirSync(`${folderPath}/src/database`);
    gen.genFiles(`${folderPath}/src/database`, "database.py");
    gen.genFiles(`${folderPath}/src/database`, "requirements.txt", template.postgreSQLRequirements);

    // Criando arquivos de cálculo do projeto
    fs.mkdirSync(`${folderPath}/src/calculator`);
    gen.genFiles(`${folderPath}/src/calculator`, "__init__.py");
    gen.genFiles(`${folderPath}/src/calculator`, "calculator.py", template.scientificCalculatorClass);

    // Criando arquivos de testes dos cálculos
    fs.mkdirSync(`${folderPath}/tests/calculator`);
    gen.genFiles(`${folderPath}/tests/calculator`, "__init__.py");
    gen.genFiles(`${folderPath}/tests/calculator`, "test_calculator.py", template.testScientificCalculatorClass);

    // Criando arquivos de ambiente do projeto
    gen.genEnvironment(folderPath);

    console.log("Project created successfully!");
  } else {
    alreadyExistsMessage(folderPath);
  }
}


function createAdvancedFlaskAppStructure(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
    fs.mkdirSync(`${folderPath}/app`);
    gen.genFiles(`${folderPath}/app`, "__init__.py", template.initHelp);
    gen.genFiles(
      `${folderPath}/app`,
      `${projectName}.py`,
      template.flaskTemplate
    );
    gen.genFiles(`${folderPath}/app`, "extensions.py");

    fs.mkdirSync(`${folderPath}/app/helpers`);
    gen.genFiles(`${folderPath}/app/helpers`, "__init__.py");
    gen.genFiles(`${folderPath}/app/helpers`, "views.py");
    gen.genFiles(`${folderPath}/app/helpers`, "models.py");
    gen.genFiles(`${folderPath}/app/helpers`, "commands.py");

    fs.mkdirSync(`${folderPath}/app/auth`);
    gen.genFiles(`${folderPath}/app/auth`, "__init__.py");
    gen.genFiles(`${folderPath}/app/auth`, "routes.py");
    gen.genFiles(`${folderPath}/app/auth`, "views.py");
    gen.genFiles(`${folderPath}/app/auth`, "models.py");
    gen.genFiles(
      `${folderPath}/app/auth`,
      "forms.py",
      "# Create your http forms here"
    );
    gen.genFiles(
      `${folderPath}/app/auth`,
      "commands.py",
      "# Custom terminal commands to ease your workflow. "
    );

    fs.mkdirSync(`${folderPath}/app/ui`);
    fs.mkdirSync(`${folderPath}/app/ui/static`);
    fs.mkdirSync(`${folderPath}/app/ui/templates`);

    fs.mkdirSync(`${folderPath}/app/ui/static/css`);
    gen.genFiles(`${folderPath}/app/ui/static/css`, "style.css");
    fs.mkdirSync(`${folderPath}/app/ui/static/js`);
    gen.genFiles(`${folderPath}/app/ui/static/js`, "custom.js");

    gen.genFiles(`${folderPath}/app/ui/templates`, "404.html");
    gen.genFiles(`${folderPath}/app/ui/templates`, "500.html");
    gen.genFiles(`${folderPath}/app/ui/templates`, "base.html");

    fs.mkdirSync(`${folderPath}/tests`);
    gen.genFiles(`${folderPath}/tests`, "__init__.py");
    gen.genFiles(`${folderPath}/conftest`, "__init__.py");

    fs.mkdirSync(`${folderPath}/tests/auth`);
    gen.genFiles(`${folderPath}/tests/auth`, "__init__.py");
    gen.genFiles(`${folderPath}/tests/auth`, "test_views.py");

    gen.genGitIgnore(folderPath);
    gen.genLicense(folderPath);
    gen.genReadMe(folderPath, projectName);
    gen.genFiles(
      folderPath,
      "config.py",
      "# All your permanent configurations goes here."
    );
    gen.genFiles(
      folderPath,
      "wsgi.py",
      "# wsgi module to integrate app with web servers like apache, gunicorn. "
    );
    gen.genEnvironment(folderPath);
  } else {
    alreadyExistsMessage(folderPath);
  }
}


async function createSeniorFlaskProject(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);

    // Create app directory
    fs.mkdirSync(`${folderPath}/app`);
    gen.genFiles(`${folderPath}/app`, "__init__.py", template.initHelp);
    gen.genFiles(
      `${folderPath}/app`,
      `${projectName}.py`,
      template.projectNamePyHelp
    );

    // Create database directory
    fs.mkdirSync(`${folderPath}/database`);

    // Create backups directory
    fs.mkdirSync(`${folderPath}/backups`);

    // Create tests directory
    fs.mkdirSync(`${folderPath}/tests`);
    gen.genFiles(`${folderPath}/tests`, "__init__.py");
    gen.genFiles(`${folderPath}/tests`, "test_helpers.py");

    // Create documentation directory
    gen.genFiles(
      `${folderPath}/documentation`,
      "architecture.md",
      "# Architecture Documentation"
    );
    gen.genFiles(
      `${folderPath}/documentation`,
      "api.md",
      "# API Documentation"
    );
    gen.genFiles(
      `${folderPath}/documentation`,
      "study.md",
      "# Study Documentation"
    );

    // Create devops directory
    fs.mkdirSync(`${folderPath}/devops`);
    gen.genFiles(`${folderPath}/devops`, "Makefile");
    gen.genFiles(`${folderPath}/devops`, "docker-compose.yml");
    gen.genFiles(`${folderPath}/devops`, "jenkinsfile");
    gen.genFiles(`${folderPath}/devops`, "nginx.conf");
    gen.genFiles(`${folderPath}/devops`, "Dockerfile");
    gen.genFiles(`${folderPath}/devops`, "entrypoint.sh");

    // Create version file
    fs.writeFileSync(`${folderPath}/version.txt`, "1.0.0");

    // Create husky directory
    fs.mkdirSync(`${folderPath}/husky`);
    gen.genFiles(`${folderPath}/husky`, "pre-commit");

    // Create gitignore
    gen.genGitIgnore(folderPath);

    // Create license file
    gen.genLicense(folderPath);

    // Create readme file
    gen.genReadMe(
      folderPath,
      projectName,
      "# Project Title",
      "## Table of Contents\n- [Architecture Documentation](./documentation/architecture.md)\n- [API Documentation](./documentation/api.md)\n- [Study Documentation](./documentation/study.md)\n- [Installation](#installation)\n- [How to Run](#how-to-run)\n- [Running with Docker](#running-with-docker)\n- [Testing](#testing)\n- [Contributors](#contributors)"
    );

    // Create requirements file
    gen.genFiles(folderPath, "requirements.txt", "Flask\nSQLAlchemy\npsycopg2-binary\npytest\npydantic\nalembic\nflask-admin\nflask-security\nflask-login\nflask-mail\nflask-caching\nflask-babel\nflask-assets\nflask-migrate\nflask-jwt-extended\nflask-restful\nflask-script\nflask-session\npytz\ndotenv\nrequests");

    // Create main app files
    gen.genFiles(`${folderPath}/app`, "factory.py", template.factoryPyHelp);
    gen.genFiles(`${folderPath}/app`, "strategy.py", template.strategyPyHelp);
    gen.genFiles(`${folderPath}/app`, "models.py", template.modelsPyHelp);
    gen.genFiles(`${folderPath}/app`, "views.py", template.viewsPyHelp);
    gen.genFiles(`${folderPath}/app`, "routes.py", template.routesPyHelp);
    gen.genFiles(`${folderPath}/app`, "forms.py", template.formsPyHelp);

    // Create database files
    gen.genFiles(`${folderPath}/app/db`, "__init__.py", template.initHelp);
    gen.genFiles(`${folderPath}/app/db`, "models.py", template.modelsPyHelp);
    gen.genFiles(`${folderPath}/app/db`, "repositories.py", template.repositoriesPyHelp);

    // Create infrastructure files
    gen.genFiles(`${folderPath}/app/infrastructure`, "__init__.py", template.initHelp);
    gen.genFiles(`${folderPath}/app/infrastructure`, "config.py", template.configPyHelp);
    gen.genFiles(`${folderPath}/app/infrastructure`, "logger.py", template.loggerPyHelp);

    // Create middleware files
    gen.genFiles(`${folderPath}/app/middleware`, "__init__.py", template.initHelp);
    gen.genFiles(`${folderPath}/app/middleware`, "cors.py", template.corsPyHelp);
    gen.genFiles(`${folderPath}/app/middleware`, "jwt.py", template.jwtPyHelp);

    // Create utils files
    gen.genFiles(`${folderPath}/app/utils`, "__init__.py", template.initHelp);
    gen.genFiles(`${folderPath}/app/utils`, "validators.py", template.validatorsPyHelp);

    // Create tests files
    fs.mkdirSync(`${folderPath}/tests`);
    gen.genFiles(`${folderPath}/tests`, "__init__.py", template.initHelp);
    gen.genFiles(`${folderPath}/tests`, "test_app.py", template.testAppPyHelp);
    gen.genFiles(`${folderPath}/tests`, "test_auth.py", template.testAuthPyHelp);

    // Create Makefile
    gen.genFiles(folderPath, "Makefile", template.makefileHelp);

    // Create shell scripts
    gen.genFiles(folderPath, "start.sh", template.startShHelp);
    gen.genFiles(folderPath, "stop.sh", template.stopShHelp);
    gen.genFiles(folderPath, "migrate.sh", template.migrateShHelp);

    // Create CI/CD files
    gen.genFiles(folderPath, ".github/workflows/main.yml", template.githubWorkflowYmlHelp);
    gen.genFiles(folderPath, ".gitlab-ci.yml", template.gitlabCiYmlHelp);

    // Create version files
    gen.genFiles(folderPath, "VERSION", "0.0.1\n");
    gen.genFiles(folderPath, "VERSION.in", "0.0.1\n");

    // Create environment variables file
    gen.genEnvironment(folderPath, "development");
    gen.genEnvironment(folderPath, "production");

  } else {
    console.log("Folder already exists");
  }
}
// add function of Django Project
// add function of Flask, DevOPS, files, PostgreSQL Project


function createBigDataProject(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);

    // Flask
    fs.mkdirSync(`${folderPath}/app`);
    fs.mkdirSync(`${folderPath}/app/flask`);
    fs.mkdirSync(`${folderPath}/app/flask/api`);
    fs.mkdirSync(`${folderPath}/app/flask/api/controllers`);
    fs.mkdirSync(`${folderPath}/app/flask/api/models`);
    fs.mkdirSync(`${folderPath}/app/flask/api/services`);

    gen.genFiles(`${folderPath}/app/flask/api`, "__init__.py");
    gen.genFiles(`${folderPath}/app/flask/api`, "config.py");
    gen.genFiles(`${folderPath}/app/flask/api/controllers`, "controller.py");
    gen.genFiles(`${folderPath}/app/flask/api/models`, "model.py");
    gen.genFiles(`${folderPath}/app/flask/api/services`, "service.py");
    gen.genFiles(`${folderPath}/app/flask`, "__init__.py");
    gen.genFiles(`${folderPath}/app/flask`, "app.py");

    // Hadoop
    fs.mkdirSync(`${folderPath}/app/hadoop`);
    fs.mkdirSync(`${folderPath}/app/hadoop/hdfs`);
    fs.mkdirSync(`${folderPath}/app/hadoop/hbase`);
    fs.mkdirSync(`${folderPath}/app/hadoop/mapreduce`);

    gen.genFiles(`${folderPath}/app/hadoop/mapreduce`, "mapper.py");
    gen.genFiles(`${folderPath}/app/hadoop/mapreduce`, "reducer.py");
    gen.genFiles(`${folderPath}/app/hadoop`, "__init__.py");

    // DevOps
    fs.mkdirSync(`${folderPath}/devops`);
    fs.mkdirSync(`${folderPath}/devops/ansible`);
    fs.mkdirSync(`${folderPath}/devops/docker`);
    fs.mkdirSync(`${folderPath}/devops/kubernetes`);

    gen.genFiles(`${folderPath}/devops/ansible`, "playbook.yml");
    gen.genFiles(`${folderPath}/devops/docker`, "Dockerfile");
    gen.genFiles(`${folderPath}/devops/kubernetes`, "deployment.yml");
    gen.genFiles(`${folderPath}/devops`, "__init__.py");

    // Tests
    fs.mkdirSync(`${folderPath}/tests`);
    gen.genFiles(`${folderPath}/tests`, "test_devops.py");
    gen.genFiles(`${folderPath}/tests`, "test_flask.py");
    gen.genFiles(`${folderPath}/tests`, "test_hadoop.py");
    gen.genFiles(`${folderPath}/tests`, "helpers_tests.py");
    gen.genFiles(`${folderPath}/tests`, "tests.py");

    // Docker Compose
    gen.genFiles(folderPath, "docker-compose.yml", template.dockerComposeContent);

    // Other Files
    gen.genGitIgnore(folderPath);
    gen.genLicense(folderPath);
    gen.genReadMe(folderPath, projectName);
    gen.genFiles(folderPath, "Makefile");
    gen.genFiles(folderPath, "requirements.txt");
    gen.genFiles(folderPath, "setup.py");
    gen.genEnvironment(folderPath);

    // Initial commit
    askForInitialCommit(folderPath, ":tada: initial commit");
  } else {
    alreadyExistsMessage(folderPath);
  }
}


function createDevOpsProject(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);

    // Ansible
    fs.mkdirSync(`${folderPath}/ansible`);
    fs.mkdirSync(`${folderPath}/ansible/inventories`);
    fs.mkdirSync(`${folderPath}/ansible/playbooks`);
    fs.mkdirSync(`${folderPath}/ansible/roles`);
    gen.genFiles(`${folderPath}/ansible`, "ansible.cfg");
    gen.genFiles(`${folderPath}/ansible`, "hosts");
    gen.genFiles(`${folderPath}/ansible`, "requirements.yml");
    gen.genFiles(`${folderPath}/ansible/playbooks`, "deploy.yml");
    gen.genFiles(`${folderPath}/ansible/playbooks`, "setup.yml");

    // Docker
    fs.mkdirSync(`${folderPath}/docker`);
    fs.mkdirSync(`${folderPath}/docker/nginx`);
    fs.mkdirSync(`${folderPath}/docker/nginx/conf.d`);
    fs.mkdirSync(`${folderPath}/docker/nginx/ssl`);
    fs.mkdirSync(`${folderPath}/docker/php`);
    fs.mkdirSync(`${folderPath}/docker/postgres`);
    fs.mkdirSync(`${folderPath}/docker/postgres/data`);

    gen.genFiles(`${folderPath}/docker`, "docker-compose.yml");
    gen.genFiles(`${folderPath}/docker/nginx`, "Dockerfile");
    gen.genFiles(`${folderPath}/docker/nginx/conf.d`, "default.conf");
    gen.genFiles(`${folderPath}/docker/nginx/ssl`, "ssl.crt");
    gen.genFiles(`${folderPath}/docker/nginx/ssl`, "ssl.key");
    gen.genFiles(`${folderPath}/docker/php`, "Dockerfile");
    gen.genFiles(`${folderPath}/docker/postgres`, "Dockerfile");
    gen.genFiles(`${folderPath}/docker/postgres`, "init.sql");

    // Jenkins
    fs.mkdirSync(`${folderPath}/jenkins`);
    fs.mkdirSync(`${folderPath}/jenkins/jobs`);
    fs.mkdirSync(`${folderPath}/jenkins/plugins`);

    gen.genFiles(`${folderPath}/jenkins`, "Dockerfile");
    gen.genFiles(`${folderPath}/jenkins`, "plugins.txt");
    gen.genFiles(`${folderPath}/jenkins/jobs`, "sample.xml");

    // Kubernetes
    fs.mkdirSync(`${folderPath}/kubernetes`);
    fs.mkdirSync(`${folderPath}/kubernetes/deployments`);
    fs.mkdirSync(`${folderPath}/kubernetes/services`);

    gen.genFiles(`${folderPath}/kubernetes/deployments`, "sample-deployment.yml");
    gen.genFiles(`${folderPath}/kubernetes/services`, "sample-service.yml");

    // Other Files
    gen.genGitIgnore(folderPath);
    gen.genLicense(folderPath);
    gen.genReadMe(folderPath, projectName);
    gen.genFiles(folderPath, "Makefile");
    gen.genFiles(folderPath, "README.md");
    gen.genEnvironment(folderPath);

    // Initial commit
    askForInitialCommit(folderPath, ":tada: initial commit");
  } else {
    alreadyExistsMessage(folderPath);
  }
}


// Função para criar a estrutura do projeto
function createProjectCPP(folderPath, projectName) {

  const fs = require('fs');
  const { spawnSync } = require('child_process');

  // Constantes de template
  const template = {
    gitIgnoreContent: `
node_modules/
__pycache__/
*.pyc
*.log
`,
    flaskTemplate: `
from flask import Flask

app = Flask(__name__)

@app.route('/')
def hello_world():
  return 'Hello, World!'

if __name__ == '__main__':
  app.run()
`,
    packageJson: {
      name: '',
      version: '0.1.0',
      description: '',
      main: 'index.js',
      scripts: {
        start: 'node index.js',
        test: 'echo "Error: no test specified" && exit 1'
      },
      author: '',
      license: 'MIT',
      dependencies: {
        'express': '^4.17.1'
      }
    },
    indexJs: `
      const express = require('express')
      const app = express()
      const port = 3000

      app.get('/', (req, res) => {
        res.send('Hello World!')
      })

      app.listen(port, () => {
        console.log(\`Example app listening at http://localhost:\${port}\`)
      })
      `
  }
  if (!fs.existsSync(folderPath)) {
    // Cria a pasta raiz do projeto
    fs.mkdirSync(folderPath);

    // Cria a pasta do backend
    fs.mkdirSync(`${folderPath}/backend`);
    fs.writeFileSync(`${folderPath}/backend/app.py`, template.flaskTemplate);

    // Cria a pasta do frontend
    fs.mkdirSync(`${folderPath}/frontend`);
    fs.writeFileSync(`${folderPath}/frontend/package.json`, JSON.stringify(template.packageJson, null, 2));
    fs.writeFileSync(`${folderPath}/frontend/index.js`, template.indexJs);

    // Cria o arquivo Dockerfile
    fs.writeFileSync(`${folderPath}/Dockerfile`, `
      FROM node:14

      WORKDIR /app

      COPY ./frontend/package.json ./
      RUN npm install

      COPY ./backend/app.py ./

      EXPOSE 5000
      CMD [ "npm", "start" ]`
    );

    // Cria o arquivo docker-compose.yml
    fs.writeFileSync(`${folderPath}/docker-compose.yml`, `
      version: '3'

      services:
        db:
          image: postgres
          environment:
            POSTGRES_PASSWORD: example
        web:
          build: .
          ports:
            - "5000:5000"
          depends_on:
            - db
          environment:
            DATABASE_URL: postgresql://postgres:example@db:5432`
    );

    // Cria o arquivo .gitignore
    fs.writeFileSync(`${folderPath}/.gitignore`, template.gitIgnoreContent);

    // Cria o arquivo README.md
    fs.writeFileSync(`${folderPath}/README.md`, `# ${projectName}`);

    console.log(`Project "${projectName}" created successfully!`);

    // Inicializa o repositório Git e realiza o primeiro commit
    const gitInit = spawnSync('git', ['init'], { cwd: folderPath });
    if (gitInit.status === 0) {
      console.log('Initialized Git repository');

      const gitAdd = spawnSync('git', ['add', '.'], { cwd: folderPath });
      if (gitAdd.status === 0) {
        console.log('Added files to Git repository');

        const gitCommit = spawnSync('git', ['commit', '-m', ':tada: Initial commit'], { cwd: folderPath });
        if (gitCommit.status === 0)
          console.log('Committed initial files to Git repository');

        // Inicializa o ambiente virtual Python
        const venvInit = spawnSync('python3', ['-m', 'venv', 'venv'], { cwd: folderPath });
        if (venvInit.status === 0) {
          console.log('Initialized Python virtual environment');

          // Ativa o ambiente virtual Python e instala as dependências
          const venvActivate = spawnSync('source', `${folderPath}/venv/bin/activate`, { shell: true });
          if (venvActivate.status === 0) {
            console.log('Activated Python virtual environment');

            const pipInstall = spawnSync('pip', ['install', '-r', 'requirements.txt'], { cwd: folderPath });
            if (pipInstall.status === 0) {
              console.log('Installed Python dependencies');

              // Inicializa o servidor do Docker
              const dockerUp = spawnSync('docker-compose', ['up', '-d'], { cwd: folderPath });
              if (dockerUp.status === 0) {
                console.log('Started Docker containers');

                // Finaliza a execução da função com sucesso
                console.log(`Project "${projectName}" created successfully at ${folderPath}`);
                return true;
              } else {
                console.log('Error starting Docker containers');
              }
            } else {
              console.log('Error installing Python dependencies');
            }
          } else {
            console.log('Error activating Python virtual environment');
          }
        } else {
          console.log('Error initializing Python virtual environment');
        }
      } else {
        console.log('Error initializing Git repository');
      }
      
      // Em caso de erro, remove a pasta criada
      fs.rmdirSync(folderPath, { recursive: true });
      console.log(`Failed to create project "${projectName}"`);
      return false;
    }
    else {
      alreadyExistsMessage(folderPath);
      return false;
    }
  }
}


function createBeachRestaurantProject(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);

    fs.mkdirSync(`${folderPath}/api`);
    fs.mkdirSync(`${folderPath}/api/controllers`);
    fs.mkdirSync(`${folderPath}/api/models`);
    fs.mkdirSync(`${folderPath}/api/services`);
    gen.genFiles(`${folderPath}/api`, "config.py");
    gen.genFiles(`${folderPath}/api`, "database.py", template.postgreSQLConn);

    fs.mkdirSync(`${folderPath}/app`);
    gen.genFiles(`${folderPath}/app`, "__init__.py", template.initHelp);
    gen.genFiles(
      `${folderPath}/app`,
      `${projectName}.py`,
      template.flaskTemplate
    );
    gen.genFiles(`${folderPath}/app`, "extensions.py");
    fs.mkdirSync(`${folderPath}/app/ui`);
    fs.mkdirSync(`${folderPath}/app/ui/static`);
    fs.mkdirSync(`${folderPath}/app/ui/templates`);
    fs.mkdirSync(`${folderPath}/tests`);

    gen.genFiles(`${folderPath}/tests`, "__init__.py");
    gen.genFiles(`${folderPath}/tests`, "conftest.py");
    fs.mkdirSync(`${folderPath}/tests/api`);
    fs.mkdirSync(`${folderPath}/tests/api/controllers`);
    fs.mkdirSync(`${folderPath}/tests/api/models`);
    fs.mkdirSync(`${folderPath}/tests/api/services`);

    gen.genGitIgnore(folderPath);
    gen.genLicense(folderPath);
    gen.genReadMe(folderPath, projectName);
    gen.genFiles(folderPath, "docker-compose.yml", template.dockerComposeBeachRestaurant);
    gen.genFiles(folderPath, "Makefile", template.makefile);
    gen.genEnvironment(folderPath);
  } else {
    alreadyExistsMessage(folderPath);
  }
}


function createLibraryAPIProject(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);
    // Create app folder
    fs.mkdirSync(`${folderPath}/app`);
    gen.genFiles(`${folderPath}/app`, "__init__.py", template.initHelp);
    gen.genFiles(
      `${folderPath}/app`,
      "main.py",
      template.flaskTemplate + template.postgresqlTemplate
    );
    fs.mkdirSync(`${folderPath}/app/controllers`);
    fs.mkdirSync(`${folderPath}/app/models`);
    fs.mkdirSync(`${folderPath}/app/routes`);
    fs.mkdirSync(`${folderPath}/app/utils`);

    gen.genFiles(`${folderPath}/app/controllers`, "__init__.py");
    gen.genFiles(`${folderPath}/app/controllers`, "books.py");
    gen.genFiles(`${folderPath}/app/controllers`, "borrow.py");
    gen.genFiles(`${folderPath}/app/controllers`, "return.py");
    gen.genFiles(`${folderPath}/app/controllers`, "purchase.py");

    gen.genFiles(`${folderPath}/app/models`, "__init__.py");
    gen.genFiles(`${folderPath}/app/models`, "book.py");
    gen.genFiles(`${folderPath}/app/models`, "borrow.py");
    gen.genFiles(`${folderPath}/app/models`, "return.py");
    gen.genFiles(`${folderPath}/app/models`, "purchase.py");

    gen.genFiles(`${folderPath}/app/routes`, "__init__.py");
    gen.genFiles(`${folderPath}/app/routes`, "books.py");
    gen.genFiles(`${folderPath}/app/routes`, "borrow.py");
    gen.genFiles(`${folderPath}/app/routes`, "return.py");
    gen.genFiles(`${folderPath}/app/routes`, "purchase.py");

    gen.genFiles(`${folderPath}/app/utils`, "__init__.py");
    gen.genFiles(`${folderPath}/app/utils`, "database.py");

    // Create tests folder
    fs.mkdirSync(`${folderPath}/tests`);
    gen.genFiles(`${folderPath}/tests`, "__init__.py");
    gen.genFiles(`${folderPath}/tests`, "test_books.py");
    gen.genFiles(`${folderPath}/tests`, "test_borrow.py");
    gen.genFiles(`${folderPath}/tests`, "test_return.py");
    gen.genFiles(`${folderPath}/tests`, "test_purchase.py");

    // Create docker-compose.yml file
    gen.genFiles(folderPath, "docker-compose.yml", template.dockerComposeContent);

    // Generate remaining files
    gen.genGitIgnore(folderPath);
    gen.genLicense(folderPath);
    gen.genReadMe(folderPath, projectName);
    gen.genFiles(folderPath, "Makefile", template.makefileContent);
    gen.genEnvironment(folderPath);

  } else {
    alreadyExistsMessage(folderPath);
  }
}


function createFlaskAuthProject(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    // Create folder structure
    fs.mkdirSync(folderPath);
    fs.mkdirSync(`${folderPath}/app`);
    fs.mkdirSync(`${folderPath}/tests`);
    fs.mkdirSync(`${folderPath}/migrations`);

    // Create app files
    gen.genFiles(`${folderPath}/app`, "__init__.py", template.initHelp);
    gen.genFiles(`${folderPath}/app`, `${projectName}.py`, template.flaskTemplate);
    gen.genFiles(`${folderPath}/app`, "extensions.py");
    gen.genFiles(`${folderPath}/app`, "models.py", template.modelsHelp);
    gen.genFiles(`${folderPath}/app`, "routes.py", template.routesHelp);
    gen.genFiles(`${folderPath}/app`, "utils.py", template.utilsHelp);
    gen.genFiles(`${folderPath}/app`, "decorators.py", template.decoratorsHelp);

    // Create authentication blueprint
    fs.mkdirSync(`${folderPath}/app/auth`);
    gen.genFiles(`${folderPath}/app/auth`, "__init__.py", template.authInitHelp);
    gen.genFiles(`${folderPath}/app/auth`, "models.py", template.authModelsHelp);
    gen.genFiles(`${folderPath}/app/auth`, "routes.py", template.authRoutesHelp);
    gen.genFiles(`${folderPath}/app/auth`, "forms.py", template.authFormsHelp);

    // Create test files
    gen.genFiles(`${folderPath}/tests`, "__init__.py");
    gen.genFiles(`${folderPath}/tests`, "conftest.py");
    gen.genFiles(`${folderPath}/tests`, "test_auth.py", template.testAuthHelp);

    // Create database migration files
    gen.genFiles(`${folderPath}/migrations`, ".gitkeep");

    // Create project files
    gen.genFiles(folderPath, "README.md", template.readmeHelp(projectName));
    gen.genFiles(folderPath, "requirements.txt", template.requirementsHelp);
    gen.genFiles(folderPath, "config.py", template.configHelp);
    gen.genFiles(folderPath, "setup.py", template.setupHelp(projectName));
    gen.genFiles(folderPath, "manage.py", template.manageHelp);
    gen.genFiles(folderPath, "Makefile", template.makefileHelp(projectName));

    // Create Dockerfiles
    gen.genFiles(folderPath, "Dockerfile", template.dockerfileFlaskHelp);
    gen.genFiles(folderPath, "docker-compose.yml", template.dockerComposeFlaskHelp);

    // Create environment file
    gen.genEnvironment(folderPath);

    console.log(`${projectName} created successfully!`);
  } else {
    alreadyExistsMessage(folderPath);
  }
}


function createScientificCalculatorFlaskDevOpsProject(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    // Criando diretórios principais
    fs.mkdirSync(folderPath);
    fs.mkdirSync(`${folderPath}/app`);
    fs.mkdirSync(`${folderPath}/tests`);
    fs.mkdirSync(`${folderPath}/db`);

    // Criando arquivos do Flask
    gen.genFiles(`${folderPath}/app`, "__init__.py", template.initHelp);
    gen.genFiles(`${folderPath}/app`, `${projectName}.py`, template.scientificCalculatorFlaskTemplate);
    gen.genFiles(`${folderPath}/app`, "extensions.py");

    // Criando subdiretório helpers
    fs.mkdirSync(`${folderPath}/app/helpers`);
    gen.genFiles(`${folderPath}/app/helpers`, "__init__.py");
    gen.genFiles(`${folderPath}/app/helpers`, "views.py");
    gen.genFiles(`${folderPath}/app/helpers`, "models.py");
    gen.genFiles(`${folderPath}/app/helpers`, "commands.py");

    // Criando subdiretório auth
    fs.mkdirSync(`${folderPath}/app/auth`);
    gen.genFiles(`${folderPath}/app/auth`, "__init__.py");
    gen.genFiles(`${folderPath}/app/auth`, "routes.py");
    gen.genFiles(`${folderPath}/app/auth`, "views.py");
    gen.genFiles(`${folderPath}/app/auth`, "models.py");
    gen.genFiles(`${folderPath}/app/auth`, "forms.py");
    gen.genFiles(`${folderPath}/app/auth`, "commands.py");

    // Criando subdiretório ui
    fs.mkdirSync(`${folderPath}/app/ui`);
    fs.mkdirSync(`${folderPath}/app/ui/static`);
    fs.mkdirSync(`${folderPath}/app/ui/templates`);
    fs.mkdirSync(`${folderPath}/app/ui/static/css`);
    gen.genFiles(`${folderPath}/app/ui/static/css`, "styles.css");
    fs.mkdirSync(`${folderPath}/app/ui/static/js`);
    gen.genFiles(`${folderPath}/app/ui/static/js`, "custom.js");
    gen.genFiles(`${folderPath}/app/ui/templates`, "index.html");
    gen.genFiles(`${folderPath}/app/ui/templates`, "about.html");

    // Criando arquivos de teste
    gen.genFiles(`${folderPath}/tests`, "__init__.py");
    gen.genFiles(`${folderPath}/tests`, "test_views.py");

    // Criando Dockerfile
    gen.genFiles(`${folderPath}`, "Dockerfile", template.flaskDockerfile);

    // Criando docker-compose.yml
    gen.genFiles(`${folderPath}`, "docker-compose.yml", template.flaskDockerCompose);

    // Criando arquivo de inicialização do banco de dados
    gen.genFiles(`${folderPath}/db`, "init.sql", template.postgresqlInitScript);

    // Criando arquivo Makefile
    gen.genFiles(`${folderPath}`, "Makefile", template.makefile);

    // Criando arquivo de ambiente
    gen.genEnvironment(folderPath);

    // Gerando outros arquivos padrões
    gen.genGitIgnore(folderPath);
    gen.genLicense(folderPath);
    gen.genReadMe(folderPath, projectName);
    gen.genFiles(folderPath, "requirements.txt", template.flaskRequirements);

    // Mensagem de sucesso
    console.log(`Scientific Calculator Flask DevOps project created in ${folderPath}`);
  } else {
    alreadyExistsMessage(folderPath);
  }
}


// Análise de dados
async function createDataAnalysisProject(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);

    // Create Dockerfiles
    fs.mkdirSync(`${folderPath}/docker`);
    gen.genFiles(`${folderPath}/docker`, "Dockerfile");
    gen.genFiles(`${folderPath}/docker`, "docker-compose.yml");

    // Create Python app structure
    fs.mkdirSync(`${folderPath}/api`);
    fs.mkdirSync(`${folderPath}/api/models`);
    fs.mkdirSync(`${folderPath}/api/controllers`);
    fs.mkdirSync(`${folderPath}/api/services`);
    gen.genFiles(`${folderPath}/api`, "__init__.py", template.initHelp);
    gen.genFiles(`${folderPath}/api`, "app.py", template.flaskTemplate);
    gen.genFiles(`${folderPath}/api`, "config.py");
    gen.genFiles(`${folderPath}/api`, "requirements.txt", template.requirements);
    gen.genFiles(`${folderPath}/api/models`, "book.py");
    gen.genFiles(`${folderPath}/api/controllers`, "book_controller.py");
    gen.genFiles(`${folderPath}/api/services`, "book_service.py");

    // Create test files
    fs.mkdirSync(`${folderPath}/tests`);
    gen.genFiles(`${folderPath}/tests`, "__init__.py");
    gen.genFiles(`${folderPath}/tests`, "conftest.py");
    fs.mkdirSync(`${folderPath}/tests/unit`);
    fs.mkdirSync(`${folderPath}/tests/integration`);
    gen.genFiles(`${folderPath}/tests/unit`, "__init__.py");
    gen.genFiles(`${folderPath}/tests/integration`, "__init__.py");

    // Create Makefile
    gen.genFiles(`${folderPath}`, "Makefile", template.makefile);

    // Create .env file
    gen.genFiles(`${folderPath}`, ".env", template.env);

    // Create README
    gen.genReadMe(folderPath, projectName, {
      hasBigData: true,
      hasPandas: true,
      hasMSC: true,
    });

    console.log("Project created successfully!");

  } else {
    alreadyExistsMessage(folderPath);
  }
}


function createDataScienceAutomationProject(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);

    // Criando diretórios para o projeto Django
    fs.mkdirSync(`${folderPath}/${projectName}`);
    fs.mkdirSync(`${folderPath}/${projectName}/config`);
    fs.mkdirSync(`${folderPath}/${projectName}/data`);
    fs.mkdirSync(`${folderPath}/${projectName}/models`);
    fs.mkdirSync(`${folderPath}/${projectName}/tests`);
    fs.mkdirSync(`${folderPath}/${projectName}/utils`);

    // Criando arquivos dentro do diretório config
    gen.genFiles(`${folderPath}/${projectName}/config`, "__init__.py");
    gen.genFiles(`${folderPath}/${projectName}/config`, "settings.py");

    // Criando arquivos dentro do diretório data
    gen.genFiles(`${folderPath}/${projectName}/data`, ".gitkeep");

    // Criando arquivos dentro do diretório models
    gen.genFiles(`${folderPath}/${projectName}/models`, "__init__.py");
    gen.genFiles(`${folderPath}/${projectName}/models`, "data.py");
    gen.genFiles(`${folderPath}/${projectName}/models`, "features.py");
    gen.genFiles(`${folderPath}/${projectName}/models`, "model.py");

    // Criando arquivos dentro do diretório tests
    gen.genFiles(`${folderPath}/${projectName}/tests`, "__init__.py");
    gen.genFiles(`${folderPath}/${projectName}/tests`, "data_test.py");
    gen.genFiles(`${folderPath}/${projectName}/tests`, "features_test.py");
    gen.genFiles(`${folderPath}/${projectName}/tests`, "model_test.py");

    // Criando arquivos dentro do diretório utils
    gen.genFiles(`${folderPath}/${projectName}/utils`, "__init__.py");
    gen.genFiles(`${folderPath}/${projectName}/utils`, "logger.py");
    gen.genFiles(`${folderPath}/${projectName}/utils`, "preprocessing.py");

    // Criando arquivos na raiz do projeto
    gen.genFiles(folderPath, "README.md");
    gen.genFiles(folderPath, "LICENSE");
    gen.genFiles(folderPath, "requirements.txt", "sympy");

    // Criando arquivo .env
    gen.genEnvironment(folderPath, "DB_NAME=dbname\nDB_USER=dbuser\nDB_PASSWORD=dbpass\nDB_HOST=dbhost\nDB_PORT=5432");

    // Criando arquivo Makefile
    gen.genFiles(
      folderPath,
      "Makefile",
      `
        init:
        \tpip install pipenv --upgrade
        \tpipenv install --dev

        data:
        \tpython ${projectName}/data.py

        features:
        \tpython ${projectName}/features.py

        model:
        \tpython ${projectName}/model.py

        test:
        \tpython -m pytest -vv ${projectName}/tests/

        lint:
        \tpython -m pylint ${projectName} ${projectName}/tests ${projectName}/utils

        format:
        \tpython -m black ${projectName} ${projectName}/tests ${projectName}/utils

        clean:
        \trm -rf *.egg-info
        \trm -rf *.pyc
        \trm -rf .mypy_cache/
        \trm -rf .pytest_cache/

        .PHONY: init data features model test lint format clean`
    );

  } else {
    alreadyExistsMessage(folderPath);
  }
}


function createDataScienceAutomationProject(folderPath, projectName) {
  const fs = require("fs");
  const gen = require("./generator");
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath);

    // Create main project folder
    fs.mkdirSync(`${folderPath}/${projectName}`);
    
    // Create Docker-related files
    fs.writeFileSync(`${folderPath}/Dockerfile`, template.dockerFileContent);
    fs.writeFileSync(`${folderPath}/docker-compose.yml`, template.dockerComposeContent);

    // Create the .env file for environment variables
    fs.writeFileSync(`${folderPath}/.env`, template.envContent);

    // Create the Flask app folder
    fs.mkdirSync(`${folderPath}/${projectName}/app`);

    // Create the app folders for the MVC architecture
    fs.mkdirSync(`${folderPath}/${projectName}/app/controllers`);
    fs.mkdirSync(`${folderPath}/${projectName}/app/models`);
    fs.mkdirSync(`${folderPath}/${projectName}/app/views`);

    // Create the app files for the MVC architecture
    gen.genFiles(`${folderPath}/${projectName}/app/controllers`, "main.py", template.controllerContent);
    gen.genFiles(`${folderPath}/${projectName}/app/models`, "main.py", template.modelContent);
    gen.genFiles(`${folderPath}/${projectName}/app/views`, "main.py", template.viewContent);

    // Create the app file for the Flask app
    gen.genFiles(`${folderPath}/${projectName}/app`, "__init__.py", template.initContent);

    // Create the folder for the data science scripts
    fs.mkdirSync(`${folderPath}/${projectName}/scripts`);

    // Create the Python script for data science with Pandas and Sympy
    gen.genFiles(`${folderPath}/${projectName}/scripts`, "data_science.py", template.dataScienceContent);

    // Create the file for the Makefile
    fs.writeFileSync(`${folderPath}/${projectName}/Makefile`, template.makeFileContent);

    // Create the README.md file
    gen.genReadMe(folderPath, projectName, [
      "Overview",
      "Getting Started",
      "Data Science Scripts",
      "Docker",
      "Contributing"
    ]);

    console.log(`Project '${projectName}' created successfully!`);
  } else {
    console.log(`Error: '${folderPath}' already exists!`);
  }
}


function createDataStructureProject(folderPath, projectName) {
  if (!fs.existsSync(folderPath)) {
    // Create main project directory
    fs.mkdirSync(folderPath);

    // Create directories for the Django project structure
    fs.mkdirSync(`${folderPath}/app`);
    fs.mkdirSync(`${folderPath}/config`);
    fs.mkdirSync(`${folderPath}/core`);
    fs.mkdirSync(`${folderPath}/data`);

    // Create files for the Django project structure
    gen.genFiles(`${folderPath}/app`, "__init__.py", "");
    gen.genFiles(`${folderPath}/app`, "models.py", template.modelsHelp);
    gen.genFiles(`${folderPath}/app`, "serializers.py", template.serializersHelp);
    gen.genFiles(`${folderPath}/app`, "views.py", template.viewsHelp);

    gen.genFiles(`${folderPath}/config`, "__init__.py", "");
    gen.genFiles(`${folderPath}/config`, "settings.py", template.settingsHelp);
    gen.genFiles(`${folderPath}/config`, "urls.py", template.urlsHelp);
    gen.genFiles(`${folderPath}/config`, "wsgi.py", template.wsgiHelp);

    gen.genFiles(`${folderPath}/core`, "__init__.py", "");
    gen.genFiles(`${folderPath}/core`, "data_structure.py", template.dataStructureHelp);
    gen.genFiles(`${folderPath}/core`, "data_access.py", template.dataAccessHelp);

    gen.genFiles(`${folderPath}/data`, "__init__.py", "");

    // Create files for Docker
    gen.genFiles(folderPath, "Dockerfile", template.dockerfileDataStructureHelp);
    gen.genFiles(folderPath, "docker-compose.yml", template.dockerComposeDataStructureHelp);

    // Create files for DevOps
    gen.genFiles(folderPath, "Makefile", template.makefileHelp);
    gen.genFiles(folderPath, "Jenkinsfile", template.jenkinsfileHelp);

    // Create file for environment variables
    gen.genEnvironment(folderPath);

    // Create PostgreSQL database
    console.log("Creating PostgreSQL database...");
    // ...

    console.log("Project created successfully!");
  } else {
    alreadyExistsMessage(folderPath);
  }
}


async function createFastAPIProject(folderPath, projectName) {
  try {
    // Cria a pasta raiz do projeto
    fs.mkdirSync(folderPath);

    // Cria as pastas do projeto
    fs.mkdirSync(`${folderPath}/app`);
    fs.mkdirSync(`${folderPath}/app/models`);
    fs.mkdirSync(`${folderPath}/app/controllers`);
    fs.mkdirSync(`${folderPath}/app/views`);
    fs.mkdirSync(`${folderPath}/app/utils`);
    fs.mkdirSync(`${folderPath}/tests`);

    // Cria o arquivo principal do projeto
    gen.genFiles(`${folderPath}/app`, "main.py", template.fastapiMainContent);

    // Cria os arquivos do pacote models
    gen.genFiles(`${folderPath}/app/models`, "user.py", template.userModelContent);
    gen.genFiles(`${folderPath}/app/models`, "item.py", template.itemModelContent);

    // Cria os arquivos do pacote controllers
    gen.genFiles(`${folderPath}/app/controllers`, "user_controller.py", template.userControllerContent);
    gen.genFiles(`${folderPath}/app/controllers`, "item_controller.py", template.itemControllerContent);

    // Cria os arquivos do pacote views
    gen.genFiles(`${folderPath}/app/views`, "user_view.py", template.userViewContent);
    gen.genFiles(`${folderPath}/app/views`, "item_view.py", template.itemViewContent);

    // Cria o arquivo do pacote utils
    gen.genFiles(`${folderPath}/app/utils`, "database.py", template.databaseUtilContent);

    // Cria o arquivo de testes
    gen.genFiles(`${folderPath}/tests`, "test_app.py", template.fastapiTestContent);

    // Cria o arquivo Dockerfile
    gen.genFiles(folderPath, "Dockerfile", template.dockerfileContent);

    // Cria o arquivo docker-compose.yml
    gen.genFiles(folderPath, "docker-compose.yml", template.dockerComposeContent);

    // Cria o arquivo .env
    gen.genFiles(folderPath, ".env", template.envContent);

    // Cria o arquivo Makefile
    gen.genFiles(folderPath, "Makefile", template.makefileContent);

    // Cria o arquivo README.md
    gen.genReadMe(folderPath, projectName, [
      "Overview",
      "Getting Started",
      "API Reference",
      "Contributing",
      "License"
    ]);

    console.log("FastAPI project created successfully!");

  } catch (error) {
    console.log(error);
    console.log("Error creating FastAPI project");
  }
}


function alreadyExistsMessage(folderPath) {
  vscode.window.showErrorMessage(
    `Already exists a folder named as ${
      folderPath.split("/")[folderPath.split("/").length - 1]
    }`
  );
}


module.exports = {
  activate,
  deactivate,
};
